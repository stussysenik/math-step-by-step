import * as SecureStore from "expo-secure-store";
import { useSyncExternalStore } from "react";

export type SurfaceId = "solve" | "reader" | "library" | "study";

const SURFACES: SurfaceId[] = ["solve", "reader", "library", "study"];

const slug = (value: string): string =>
  value.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

const group = (title: string, items: string[], locked: string[] = []) => ({
  title,
  items: items.map((label) => ({
    id: `${slug(title)}-${slug(label)}`,
    label,
    locked: locked.includes(label),
  })),
});

export const FEATURE_GROUPS = [
  group("Workspace", ["Surface tabs", "Brand", "Theme tool", "Session id", "Safe-area insets", "Touch targets", "Reduced motion", "Keyboard shortcuts"]),
  group("Solver", ["Problem path", "Problem library", "Editor", "Ctrl+Enter", "Modes", "Solve", "Busy state", "Badge + count", "Step timeline", "Refusal reason", "Show all steps", "Check answer", "Empty states", "State rail", "Provenance"]),
  group("Reader page", ["Book identity", "Shelf + switch", "Import PDF", "Pager", "Deep link", "Zoom", "Contents", "Coverage meters", "Page image", "Text fallback", "Line drag", "Line highlight", "Spot pinning", "Read dimming", "Locate", "Find rail", "Transcript", "Show on page", "Provenance trace"]),
  group("Reader ask", ["Ask composer", "Quote", "Intent chips", "Explain hits", "Refusal card", "Prompt selection", "Problem kinds", "Solve modes"]),
  group("Reader panels", ["Panel tabs", "Study panel", "Section problems", "Note editor", "Delete spot", "Spot list", "Copy notes", "Step player", "Show all steps", "Deck examples", "Build book", "Tutor copy", "Progress stats", "Weak pages", "Copy packet", "Toasts"]),
  group("Library", ["Text filter", "Topic filter", "Problem rows", "Concept tags", "Source + license", "State rail", "Corpus states"]),
  group("Study", ["Review", "Reset session", "Copy context", "Copy notes", "Metrics", "Weak pages", "Annotations", "State rail", "Next page"]),
  group("Chrome & text", ["Micro labels", "Stage heading", "Expression", "Helper hint", "Counts", "Monospace values", "Toasts"]),
  group("Data", ["Usage events", "Learner state", "Annotations sync", "Transcript parse"]),
  group("Invariants", ["Focus ring", "Honest states", "One primary action"], ["Focus ring", "Honest states", "One primary action"]),
];

export const ALL_FEATURES = FEATURE_GROUPS.flatMap((section) => section.items);
const LOCKED = new Set(ALL_FEATURES.filter((item) => item.locked).map((item) => item.id));
const VALID = new Set(ALL_FEATURES.map((item) => item.id));

const KEY = "mss.features";

interface Snapshot {
  flags: Record<string, boolean>;
  order: SurfaceId[];
  hidden: SurfaceId[];
}

const initial = (): Snapshot => ({ flags: {}, order: [...SURFACES], hidden: [] });
let snapshot: Snapshot = initial();
const listeners = new Set<() => void>();

function validFlags(value: unknown): Record<string, boolean> {
  const flags: Record<string, boolean> = {};
  if (value && typeof value === "object") {
    for (const [id, enabled] of Object.entries(value)) {
      if (VALID.has(id) && typeof enabled === "boolean") flags[id] = enabled;
    }
  }
  return flags;
}

function validOrder(value: unknown): SurfaceId[] {
  if (!Array.isArray(value) || value.length !== SURFACES.length) return [...SURFACES];
  if (new Set(value).size !== SURFACES.length) return [...SURFACES];
  if (!value.every((id) => SURFACES.includes(id as SurfaceId))) return [...SURFACES];
  return value as SurfaceId[];
}

function validHidden(value: unknown): SurfaceId[] {
  if (!Array.isArray(value)) return [];
  const ids = value.filter((id): id is SurfaceId => SURFACES.includes(id as SurfaceId));
  return [...new Set(ids)].slice(0, SURFACES.length - 1);
}

/** Hydrate once at app start; defaults are honest until storage answers. */
export async function hydrateFeatures(): Promise<void> {
  try {
    const saved: unknown = JSON.parse((await SecureStore.getItemAsync(KEY)) ?? "{}");
    const source = saved && typeof saved === "object" ? (saved as Record<string, unknown>) : {};
    snapshot = {
      flags: validFlags(source.flags),
      order: validOrder(source.order),
      hidden: validHidden(source.hidden),
    };
  } catch {
    snapshot = initial();
  }
  listeners.forEach((listener) => listener());
}

function commit(next: Snapshot): void {
  snapshot = next;
  listeners.forEach((listener) => listener());
  void SecureStore.setItemAsync(KEY, JSON.stringify(next));
}

const subscribe = (listener: () => void): (() => void) => {
  listeners.add(listener);
  return () => listeners.delete(listener);
};
const getSnapshot = (): Snapshot => snapshot;

/** Re-render callers when any flag or surface changes. */
export function useFeatures(): Snapshot {
  return useSyncExternalStore(subscribe, getSnapshot, getSnapshot);
}

export function useFeature(id: string): boolean {
  useSyncExternalStore(subscribe, getSnapshot, getSnapshot);
  return enabled(id);
}

export function enabled(id: string): boolean {
  if (LOCKED.has(id)) return true;
  return snapshot.flags[id] !== false;
}

export function toggle(id: string): void {
  if (!VALID.has(id) || LOCKED.has(id)) return;
  commit({ ...snapshot, flags: { ...snapshot.flags, [id]: !enabled(id) } });
}

export function visibleSurfaces(state: Snapshot = snapshot): SurfaceId[] {
  return state.order.filter((id) => !state.hidden.includes(id));
}

export function showSurface(id: SurfaceId, show: boolean): void {
  const hidden = show
    ? snapshot.hidden.filter((item) => item !== id)
    : [...snapshot.hidden.filter((item) => item !== id), id];
  if (hidden.length >= SURFACES.length) return;
  commit({ ...snapshot, hidden });
}

export function moveSurface(id: SurfaceId, delta: number): void {
  const from = snapshot.order.indexOf(id);
  const to = from + delta;
  if (from < 0 || to < 0 || to >= snapshot.order.length) return;
  const order = [...snapshot.order];
  order.splice(from, 1);
  order.splice(to, 0, id);
  commit({ ...snapshot, order });
}

export function resetAll(): void {
  commit(initial());
}

export function disabledIds(state: Snapshot = snapshot): string[] {
  return ALL_FEATURES.filter((item) => !enabledFor(state, item.id)).map((item) => item.id);
}

function enabledFor(state: Snapshot, id: string): boolean {
  if (LOCKED.has(id)) return true;
  return state.flags[id] !== false;
}
