import { createStore } from "zustand/vanilla";
import type { SyncDecision } from "./sync-decision";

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
readonly decision: SyncDecision | null;
    readonly lastSyncedAt: string | null;
  readonly error: string | null;
}

export const syncStore = createStore<SyncState>()(() => ({
  status: "idle",
    decision: null,
  lastSyncedAt: null,
  error: null,
}));
