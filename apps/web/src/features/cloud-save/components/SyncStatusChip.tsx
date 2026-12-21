import Chip, { type ChipProps } from "@mui/material/Chip";
import type { SyncStatus } from "../sync-store";

const statuses: Record<
  SyncStatus,
  { label: string; color: NonNullable<ChipProps["color"]> }
> = {
  idle: { label: "Not started", color: "default" },
  checking: { label: "Checking...", color: "info" },
  "signed-out": { label: "Not active", color: "default" },
  offline: { label: "Offline", color: "default" },
  unlinked: { label: "Not linked", color: "default" },
  "cloud-available": { label: "Cloud save available", color: "info" },
  conflict: { label: "Action required", color: "warning" },
  pending: { label: "Pending changes", color: "warning" },
  syncing: { label: "Synchronizing...", color: "info" },
  synced: { label: "Synchronized", color: "success" },
  error: { label: "Unavailable", color: "error" },
};

interface SyncStatusChipProps {
  readonly status: SyncStatus;
  readonly emailVerified: boolean;
}

export function SyncStatusChip({ status, emailVerified }: SyncStatusChipProps) {
  const { label, color } = emailVerified
    ? statuses[status]
    : { label: "Not active", color: "default" as const };

  return (
    <Chip
      size="small"
      variant="outlined"
      label={label}
      color={color}
      role="status"
    />
  );
}
