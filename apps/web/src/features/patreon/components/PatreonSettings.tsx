import Alert from "@mui/material/Alert";
import Button from "@mui/material/Button";
import Chip from "@mui/material/Chip";
import Dialog from "@mui/material/Dialog";
import DialogActions from "@mui/material/DialogActions";
import DialogContent from "@mui/material/DialogContent";
import DialogContentText from "@mui/material/DialogContentText";
import DialogTitle from "@mui/material/DialogTitle";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import type { User } from "firebase/auth";
import { useState } from "react";
import { SiPatreon } from "react-icons/si";
import type { AccountSettingsState } from "@/features/account/use-account-settings";
import { auth } from "@/features/auth/firebase";
import { useFlushLocalSave } from "@/game";
import { getPatreonCallbackFeedback } from "../patreon-callback";
import { navigateToPatreon } from "../patreon-navigation";
import type {
  PatreonCallbackResult,
  PatreonConnectionStatus,
} from "../patreon-types";

interface Props {
  readonly user: User;
  readonly callbackResult: PatreonCallbackResult | null;
  readonly onDismissCallback: () => void;
  readonly connection: AccountSettingsState;
}

const statusLabels: Record<PatreonConnectionStatus, string> = {
  loading: "Checking connection",
  connected: "Connected",
  disconnected: "Not connected",
  offline: "Offline",
  unavailable: "Unavailable",
};

export function PatreonSettings({
  user,
  callbackResult,
  onDismissCallback,
  connection,
}: Props) {
  const flushLocalSave = useFlushLocalSave();
  const [confirmDisconnect, setConfirmDisconnect] = useState(false);

  const { status, busy, error } = connection;
  const feedback = callbackResult
    ? getPatreonCallbackFeedback(callbackResult, status)
    : null;

  async function connect() {
    onDismissCallback();

    await connection.connect((url, signal) =>
      navigateToPatreon(url, signal, {
        flushLocalSave,
        isCurrentAccount: () => auth.currentUser?.uid === user.uid,
        navigate: (destination) => window.location.assign(destination),
      }),
    );
  }

  return (
    <Stack spacing={1.5}>
      <Stack
        direction={{ xs: "column", sm: "row" }}
        sx={{ alignItems: { xs: "stretch", sm: "center" } }}
        spacing={1}
      >
        <Stack sx={{ flex: 1, minWidth: 0 }} spacing={0.5}>
          <Stack
            direction="row"
            useFlexGap
            sx={{ alignItems: "center", flexWrap: "wrap" }}
            spacing={1}
          >
            <SiPatreon size={22} />
            <Typography variant="subtitle1">Patreon</Typography>
            <Chip
              label={statusLabels[status]}
              color={
                status === "connected"
                  ? "success"
                  : status === "offline" || status === "unavailable"
                    ? "warning"
                    : "default"
              }
              variant="outlined"
              size="small"
            />
          </Stack>

          <Typography variant="caption" color="textSecondary">
            {status === "offline"
              ? "Connect to the internet to manage your Patreon connection."
              : status === "connected"
                ? "Your Patreon account is connected to GLÓÐVAKA."
                : status === "disconnected"
                  ? "Link your Patreon account to GLÓÐVAKA."
                  : "Your Patreon connection has not yet been verified."}
          </Typography>
        </Stack>

        <Stack
          direction="row"
          useFlexGap
          spacing={1}
          sx={{ flexWrap: "wrap", justifyContent: "flex-end" }}
        >
          {status === "connected" && (
            <Button
              size="small"
              variant="outlined"
              color="error"
              disabled={busy !== null}
              onClick={() => setConfirmDisconnect(true)}
            >
              {busy === "disconnecting" ? "Disconnecting..." : "Disconnect"}
            </Button>
          )}

          {status === "disconnected" && (
            <Button
              size="small"
              variant="outlined"
              disabled={busy !== null}
              onClick={() => void connect()}
            >
              {busy === "connecting" ? "Connecting..." : "Connect Patreon"}
            </Button>
          )}

          {status === "unavailable" && (
            <Button
              size="small"
              variant="outlined"
              disabled={busy !== null}
              onClick={connection.refresh}
            >
              Retry
            </Button>
          )}
        </Stack>
      </Stack>

      {feedback && (
        <Alert severity={feedback.severity} onClose={onDismissCallback}>
          {feedback.message}
        </Alert>
      )}

      {error && <Alert severity="warning">{error}</Alert>}

      <Dialog
        open={confirmDisconnect}
        onClose={() => setConfirmDisconnect(false)}
        fullWidth
        maxWidth="xs"
        aria-labelledby="patreon-disconnect-title"
      >
        <DialogTitle id="patreon-disconnect-title">
          Disconnect Patreon?
        </DialogTitle>
        <DialogContent>
          <DialogContentText>
            This will remove your Patreon connection from GLÓÐVAKA. It will not
            cancel your Patreon subscription or delete your progression.
          </DialogContentText>
        </DialogContent>
        <DialogActions>
          <Button autoFocus onClick={() => setConfirmDisconnect(false)}>
            Cancel
          </Button>
          <Button
            color="error"
            variant="contained"
            disabled={status !== "connected" || busy !== null}
            onClick={() => {
              setConfirmDisconnect(false);
              onDismissCallback();
              void connection.disconnect();
            }}
          >
            Disconnect
          </Button>
        </DialogActions>
      </Dialog>
    </Stack>
  );
}
