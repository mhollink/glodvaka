export type StartupSyncDecision = "unlinked" | "cloud-available" | "conflict";

export function determineStartupSyncDecision(
  hasLocalSave: boolean,
  hasCloudSave: boolean,
): StartupSyncDecision {
  if (!hasCloudSave) {
    return "unlinked";
  }

  if (!hasLocalSave) {
    return "cloud-available";
  }

  return "conflict";
}
