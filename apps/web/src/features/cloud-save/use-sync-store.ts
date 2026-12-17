import { useStore } from "zustand";
import { type SyncState, syncStore } from "./sync-store";

export function useSyncStore<T>(selector: (state: SyncState) => T): T {
  return useStore(syncStore, selector);
}
