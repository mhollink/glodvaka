import Alert from "@mui/material/Alert";
import Button from "@mui/material/Button";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import { useAuth } from "@/features/auth/use-auth";
import { isDownloadDecision } from "../sync-decision";
import type { SyncStatus } from "../sync-store";
import { useSync } from "../use-sync";
import { useSyncStore } from "../use-sync-store";
import { BackupSettings } from "./BackupSettings";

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
  const synchronization = useSync();

  const status = useSyncStore((state) => state.status);
  const error = useSyncStore((state) => state.error);
  const decision = useSyncStore((state) => state.decision);
  const lastSyncedAt = useSyncStore((state) => state.lastSyncedAt);

  const busy = status === "checking" || status === "syncing";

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

          <Button
            variant="outlined"
            disabled={busy || !user.emailVerified}
            onClick={() => void synchronization.inspect()}
          >
            Check cloud progression
          </Button>

          {decision === "initial-upload" && (
            <>
              <Alert severity="info">
                This account does not contain any saved progression. You can
                associate your current adventure with this account.
              </Alert>

              <Button
                variant="contained"
                disabled={busy || !user.emailVerified}
                onClick={() => {
                  if (
                    window.confirm(
                      "Associate your current progression with this account?",
                    )
                  ) {
                    void synchronization.upload(true);
                  }
                }}
              >
                Associate local progression
              </Button>
            </>
          )}

          {decision === "upload" && (
            <Button
              variant="contained"
              disabled={busy || !user.emailVerified}
              onClick={() => void synchronization.upload()}
            >
              Synchronize now
            </Button>
          )}

          {decision && isDownloadDecision(decision) && (
            <>
              <Alert severity="info">
                A cloud save is available for this account. You can continue
                your adventure using that progression.
              </Alert>

              <Button
                variant="contained"
                disabled={busy || !user.emailVerified}
                onClick={() => void synchronization.download()}
              >
                Continue cloud progression
              </Button>
            </>
          )}

          {decision === "cloud-missing" && (
            <Alert severity="warning">
              The cloud save associated with your local progression could not be
              found. Your local progression remains available.
            </Alert>
          )}

          {decision === "conflict" && (
            <Alert severity="warning">
              Both this device and your account contain progression. Neither
              save has been overwritten.
            </Alert>
          )}

          {decision === "account-mismatch" && (
            <Alert severity="warning">
              Your local progression is associated with another account.
              Synchronization has been disabled.
            </Alert>
          )}

          {user.emailVerified && decision !== "account-mismatch" && (
            <BackupSettings key={user.uid} />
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
