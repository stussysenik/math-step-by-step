import * as SecureStore from "expo-secure-store";
import { Platform } from "react-native";

/** Small persistent values. Native keychain on device, localStorage on web —
 * expo-secure-store ships no web implementation, so the boundary is explicit. */

export async function read(key: string): Promise<string | null> {
  if (Platform.OS === "web") {
    try {
      return globalThis.localStorage?.getItem(key) ?? null;
    } catch {
      return null;
    }
  }
  return SecureStore.getItemAsync(key);
}

export async function write(key: string, value: string): Promise<void> {
  if (Platform.OS === "web") {
    try {
      globalThis.localStorage?.setItem(key, value);
    } catch {
      // A blocked store must not break the surface.
    }
    return;
  }
  await SecureStore.setItemAsync(key, value);
}
