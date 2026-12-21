import type { SyncDecision } from "./sync-decision";
import type { SyncInspection } from "./sync-service";
import type { SyncState, SyncStatus } from "./sync-store";

const statuses: Record<SyncDecision, SyncStatus> = {
  "new-game": "unlinked",
  "initial-upload": "unlinked",
  "initial-download": "cloud-available",
  "account-mismatch": "conflict",
  "cloud-missing": "conflict",
  conflict: "conflict",
  upload: "pending",
  download: "cloud-available",
  "up-to-date": "synced",
};

export function toSyncState(inspection: SyncInspection): SyncState {
  const { uid, decision, local } = inspection;
  const association = local?.sync;

  return {
    status: statuses[decision],
    decision,
    lastSyncedAt:
      association?.ownerUid === uid ? association.lastSyncedAt : null,
    error: null,
  };
}
