import Alert from "@mui/material/Alert";
import Button from "@mui/material/Button";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import Dialog from "@mui/material/Dialog";
import DialogActions from "@mui/material/DialogActions";
import DialogContent from "@mui/material/DialogContent";
import DialogContentText from "@mui/material/DialogContentText";
import DialogTitle from "@mui/material/DialogTitle";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import { useState } from "react";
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
            <AccountMismatchWarning
              key={user.uid}
              uid={user.uid}
              disabled={busy || !user.emailVerified || status === "offline"}
            />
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

interface AccountMismatchWarningProps {
  readonly uid: string;
  readonly disabled: boolean;
}

function AccountMismatchWarning({
  uid,
  disabled,
}: AccountMismatchWarningProps) {
  const synchronization = useSync();
  const [confirming, setConfirming] = useState(false);

  return (
    <>
      <Alert severity="warning">
        Your local progression is associated with another account and cannot be
        synchronized with your current account. Sign in to the associated
        account or{" "}
        <Button
          color="inherit"
          variant="text"
          size="small"
          disabled={disabled}
          sx={{
            display: "inline",
            minWidth: 0,
            p: 0,
            font: "inherit",
            lineHeight: "inherit",
            textDecoration: "underline",
            textTransform: "none",
            verticalAlign: "baseline",
          }}
          onClick={() => setConfirming(true)}
        >
          continue with your current account
        </Button>
        .
      </Alert>

      <Dialog
        open={confirming}
        onClose={() => setConfirming(false)}
        fullWidth
        maxWidth="xs"
        aria-labelledby="account-switch-title"
      >
        <DialogTitle id="account-switch-title">
          Replace local progression?
        </DialogTitle>
        <DialogContent>
          <DialogContentText>
            Your local progression will be permanently discarded and replaced
            with the cloud save associated with your signed-in account. If that
            account has no cloud save yet, a fresh adventure will be created and
            associated with it. Any unsynchronized local progression will be
            lost. Existing cloud saves will not be affected.
          </DialogContentText>
        </DialogContent>
        <DialogActions>
          <Button autoFocus onClick={() => setConfirming(false)}>
            Cancel
          </Button>
          <Button
            variant="contained"
            color="error"
            disabled={disabled}
            onClick={() => {
              setConfirming(false);
              void synchronization.switchAccount(uid);
            }}
          >
            Replace local progression
          </Button>
        </DialogActions>
      </Dialog>
    </>
  );
}
