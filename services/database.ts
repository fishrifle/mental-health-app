import { Platform } from "react-native";

/**
 * Temporary database stub.
 * SQLite is disabled on web.
 * A real backend (Supabase / API) will replace this.
 */

export const db = null;

export function isDatabaseAvailable() {
  return Platform.OS !== "web";
}

export async function initDatabase() {
  if (Platform.OS === "web") {
    console.log("📦 SQLite disabled on web.");
    return;
  }

  console.warn("⚠️ Mobile database not wired yet.");
}
