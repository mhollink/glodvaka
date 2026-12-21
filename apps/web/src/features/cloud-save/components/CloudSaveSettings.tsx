import Alert from "@mui/material/Alert";
import Button from "@mui/material/Button";
import Dialog from "@mui/material/Dialog";
import DialogActions from "@mui/material/DialogActions";
import DialogContent from "@mui/material/DialogContent";
import DialogContentText from "@mui/material/DialogContentText";
import DialogTitle from "@mui/material/DialogTitle";
import Stack from "@mui/material/Stack";
import type { SxProps, Theme } from "@mui/material/styles";
import Typography from "@mui/material/Typography";
import { useState } from "react";
import { MdCloudQueue, MdSync } from "react-icons/md";
import { useAuth } from "@/features/auth/use-auth";
import { isDownloadDecision } from "../sync-decision";
import { useSync } from "../use-sync";
import { useSyncStore } from "../use-sync-store";
import { BackupSettings } from "./BackupSettings";
import { SyncStatusChip } from "./SyncStatusChip";

const actionAlertSx: SxProps<Theme> = {
  flexWrap: { xs: "wrap", sm: "nowrap" },
  "& .MuiAlert-message": { minWidth: 0, flex: 1 },
  "& .MuiAlert-action": {
    ml: "auto",
    pl: { xs: 0, sm: 2 },
    flexBasis: { xs: "100%", sm: "auto" },
    justifyContent: "flex-end",
  },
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

  const disabled = busy || !user.emailVerified;
  const requiresAttention =
    decision === "initial-upload" ||
    decision === "conflict" ||
    decision === "cloud-missing" ||
    decision === "account-mismatch" ||
    (decision !== null && isDownloadDecision(decision));

  return (
    <Stack spacing={1.5}>
      <Stack
        direction={{ xs: "column", sm: "row" }}
        sx={{
          alignItems: { xs: "stretch", sm: "center" },
        }}
        spacing={1}
      >
        <Stack sx={{ flex: 1, minWidth: 0 }} spacing={0.5}>
          <Stack
            direction="row"
            useFlexGap
            sx={{
              alignItems: "center",
              flexWrap: "wrap",
            }}
            spacing={1}
          >
            <MdCloudQueue size={22} />
            <Typography variant="subtitle1">Cloud synchronization</Typography>
            <SyncStatusChip
              status={status}
              emailVerified={user.emailVerified}
            />
          </Stack>
          {lastSyncedAt && (
            <Typography variant="caption" color="textSecondary">
              Last synchronized: {new Date(lastSyncedAt).toLocaleString()}
            </Typography>
          )}
          {status === "offline" && (
            <Typography variant="caption" color="textSecondary">
              Playing offline. Progression is stored locally.
            </Typography>
          )}
        </Stack>

        <Stack
          direction="row"
          useFlexGap
          spacing={1}
          sx={{
            flexWrap: "wrap",
            justifyContent: "flex-end",
          }}
        >
          {user.emailVerified && decision !== "account-mismatch" && (
            <BackupSettings key={user.uid} />
          )}
          <Button
            size="small"
            variant="outlined"
            startIcon={<MdSync />}
            disabled={disabled}
            onClick={() =>
              void (requiresAttention
                ? synchronization.inspect()
                : synchronization.automatic(user.uid))
            }
          >
            {requiresAttention ? "Check cloud progression" : "Sync now"}
          </Button>
        </Stack>
      </Stack>

      {(error || status === "error") && (
        <Alert severity="warning">
          {error ?? "Cloud synchronization is currently unavailable."}
        </Alert>
      )}

      {decision === "initial-upload" && (
        <Alert
          severity="info"
          action={
            <Button
              size="small"
              color="inherit"
              disabled={disabled}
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
          }
          sx={actionAlertSx}
        >
          This account does not contain any saved progression. You can associate
          your current adventure with this account.
        </Alert>
      )}

      {decision && isDownloadDecision(decision) && (
        <Alert
          severity="info"
          action={
            <Button
              size="small"
              color="inherit"
              disabled={disabled}
              onClick={() => void synchronization.download()}
            >
              Continue cloud progression
            </Button>
          }
          sx={actionAlertSx}
        >
          A cloud save is available for this account.
        </Alert>
      )}

      {decision === "cloud-missing" && (
        <Alert severity="warning">
          The cloud save associated with your local progression could not be
          found. Your local progression remains available.
        </Alert>
      )}

      {decision === "conflict" && (
        <Alert severity="warning">
          Both this device and your account contain progression. Neither save
          has been overwritten.
        </Alert>
      )}

      {decision === "account-mismatch" && (
        <AccountMismatchWarning
          key={user.uid}
          uid={user.uid}
          disabled={disabled || status === "offline"}
        />
      )}
    </Stack>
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
