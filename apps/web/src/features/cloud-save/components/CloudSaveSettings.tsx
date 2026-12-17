import Alert from "@mui/material/Alert";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import { useAuth } from "@/features/auth/use-auth";
import type { SyncStatus } from "../sync-store";
import { useSyncStore } from "../use-sync-store";

const messages: Record<SyncStatus, string> = {
  idle: "Cloud synchronization has not started.",
  checking: "Checking cloud progression...",
  "signed-out": "Cloud synchronization is not active.",
  offline: "Playing offline. Progression is stored locally.",
  unlinked: "No cloud save is associated with this account.",
  "cloud-available": "An existing cloud save is available.",
  conflict: "Independent local and cloud saves were detected.",
  pending: "Local changes are waiting to be synchronized.",
  syncing: "Synchronizing progression...",
  synced: "Your progression is synchronized.",
  error: "Cloud synchronization is currently unavailable.",
};

export function CloudSaveSettings() {
  const { user } = useAuth();

  const status = useSyncStore((state) => state.status);
  const error = useSyncStore((state) => state.error);

  const lastSyncedAt = useSyncStore((state) => state.lastSyncedAt);

  if (!user) {
    return null;
  }

  return (
    <Card variant="outlined">
      <CardContent>
        <Stack spacing={2}>
          <Typography variant="h6">Cloud synchronization</Typography>

          <Alert
            severity={
              status === "synced"
                ? "success"
                : status === "error" || status === "conflict"
                  ? "warning"
                  : "info"
            }
          >
            {error ?? messages[status]}
          </Alert>

          {lastSyncedAt && (
            <Typography variant="body2" color="text.secondary">
              Last synchronized: {new Date(lastSyncedAt).toLocaleString()}
            </Typography>
          )}

          <Typography variant="caption" color="text.secondary">
            Your local progression remains available without an internet
            connection.
          </Typography>
        </Stack>
      </CardContent>
    </Card>
  );
}
