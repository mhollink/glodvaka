import type { LocalSaveRecord } from "@/game/persistence/local-save-record";
import type { CloudSaveMetadata } from "./cloud-save-types";

export type SyncDecision =
  | "new-game"
  | "initial-upload"
  | "initial-download"
  | "account-mismatch"
  | "cloud-missing"
  | "conflict"
  | "upload"
  | "download"
  | "up-to-date";

export function determineSyncDecision(
  uid: string,
  local: LocalSaveRecord | null,
  cloud: CloudSaveMetadata | null,
): SyncDecision {
  if (!local) {
    return cloud ? "initial-download" : "new-game";
  }

  const association = local.sync;

  if (association && association.ownerUid !== uid) {
    return "account-mismatch";
  }

  if (!association) {
    return cloud ? "conflict" : "initial-upload";
  }

  if (!cloud) {
    return "cloud-missing";
  }

  if (association.saveId !== cloud.saveId) {
    return "conflict";
  }

  if (cloud.revision < association.revision) {
    return "conflict";
  }

  const localChanged = local.generation !== association.syncedGeneration;

  const cloudChanged = cloud.revision !== association.revision;

  if (localChanged && cloudChanged) {
    return "conflict";
  }

  if (localChanged) {
    return "upload";
  }

  if (cloudChanged) {
    return "download";
  }

  return "up-to-date";
}

export function isDownloadDecision(decision: SyncDecision): boolean {
  return decision === "initial-download" || decision === "download";
}
