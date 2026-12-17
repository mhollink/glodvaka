import { createStore } from "zustand/vanilla";

export type SyncStatus =
  | "idle"
  | "checking"
  | "signed-out"
  | "offline"
  | "unlinked"
  | "cloud-available"
  | "conflict"
  | "pending"
  | "syncing"
  | "synced"
  | "error";

export interface SyncState {
  readonly status: SyncStatus;
  readonly lastSyncedAt: string | null;
  readonly error: string | null;
}

export const syncStore = createStore<SyncState>()(() => ({
  status: "idle",
  lastSyncedAt: null,
  error: null,
}));
