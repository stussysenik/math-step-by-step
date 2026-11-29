import * as SecureStore from "expo-secure-store";
import { AppState, Appearance } from "react-native";
import { useSyncExternalStore } from "react";
import type { EventItem } from "contracts";
import { api } from "./api";
import { enabled } from "./features";

const SESSION_KEY = "mss.session";
const THEME_KEY = "mss.theme";
export type Theme = "light" | "dark";

function freshSession(): string {
  const uuid = globalThis.crypto?.randomUUID?.() ??
    `${Date.now().toString(36)}${Math.random().toString(36).slice(2, 10)}`;
  return `s-${uuid.replaceAll("-", "").slice(0, 16)}`;
}

let sessionId = freshSession();
let themeValue: Theme = Appearance.getColorScheme() === "dark" ? "dark" : "light";
const listeners = new Set<() => void>();
const notify = () => listeners.forEach((listener) => listener());

export async function hydrateSession(): Promise<void> {
  try {
    const saved = await SecureStore.getItemAsync(SESSION_KEY);
    if (enabled("workspace-session-id") && saved && saved.length >= 8) sessionId = saved;
    const chosen = await SecureStore.getItemAsync(THEME_KEY);
    if (chosen === "light" || chosen === "dark") themeValue = chosen;
  } catch {
    // Storage is best-effort; a fresh session still answers honestly.
  }
  notify();
}

const subscribe = (listener: () => void): (() => void) => {
  listeners.add(listener);
  return () => listeners.delete(listener);
};

export function useSession(): string {
  return useSyncExternalStore(subscribe, () => sessionId, () => sessionId);
}

export function useTheme(): Theme {
  return useSyncExternalStore(subscribe, () => themeValue, () => themeValue);
}

export function getSession(): string {
  return sessionId;
}

export async function setTheme(value: Theme): Promise<void> {
  themeValue = value;
  notify();
  try {
    await SecureStore.setItemAsync(THEME_KEY, value);
  } catch {
    // Theme still applies this session when storage is unavailable.
  }
}

let queue: EventItem[] = [];
let timer: ReturnType<typeof setTimeout> | undefined;
let inflight: Promise<void> = Promise.resolve();

async function send(events: EventItem[]): Promise<void> {
  try {
    await api.events({ session: sessionId, events });
  } catch {
    // Event tracking is best-effort; a dropped batch must not break the reader.
  }
}

function dispatch(): void {
  if (!queue.length) return;
  const events = queue;
  queue = [];
  inflight = inflight.then(() => send(events));
}

function flush(): void {
  if (timer !== undefined) {
    clearTimeout(timer);
    timer = undefined;
  }
  dispatch();
}

export function track(event: EventItem): void {
  if (!enabled("data-usage-events")) return;
  queue.push(event);
  if (queue.length >= 20) {
    flush();
    return;
  }
  if (timer !== undefined) clearTimeout(timer);
  timer = setTimeout(flush, 500);
}

/** Send queued events now and wait for the write, so folds can be re-read. */
export async function flushEvents(): Promise<void> {
  if (timer !== undefined) {
    clearTimeout(timer);
    timer = undefined;
  }
  dispatch();
  await inflight;
}

export async function resetSession(): Promise<void> {
  flush();
  sessionId = freshSession();
  notify();
  try {
    await SecureStore.setItemAsync(SESSION_KEY, sessionId);
  } catch {
    // A fresh session stays in memory when storage is unavailable.
  }
}

AppState.addEventListener("change", (state) => {
  if (state !== "active") flush();
});
