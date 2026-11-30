import Alert from "@mui/material/Alert";
import Button from "@mui/material/Button";
import CircularProgress from "@mui/material/CircularProgress";
import Dialog from "@mui/material/Dialog";
import DialogActions from "@mui/material/DialogActions";
import DialogContent from "@mui/material/DialogContent";
import DialogContentText from "@mui/material/DialogContentText";
import DialogTitle from "@mui/material/DialogTitle";
import Stack from "@mui/material/Stack";
import type { RuntimeOwnership } from "@/game/runtime/ownership/runtime-ownership";

interface Props {
  readonly ownership: RuntimeOwnership;
  readonly onPlayHere: () => void;
}

export function RuntimeOwnershipGate({ ownership, onPlayHere }: Props) {
  if (ownership.status === "active") {
    return null;
  }

  const busy =
    ownership.status === "checking" ||
    ownership.status === "acquiring" ||
    ownership.status === "releasing";

  const message = {
    checking: "Checking for an existing game session...",
    acquiring: "Switching the game to this tab...",
    releasing: "Saving your progress before switching...",
  };

  return (
    <Dialog open fullWidth maxWidth="xs">
      <DialogTitle>
        {ownership.status === "error"
          ? "Unable to start the game"
          : "Game already running"}
      </DialogTitle>

      <DialogContent>
        <Stack spacing={2}>
          {busy ? (
            <Stack direction="row" spacing={2} sx={{ alignItems: "center" }}>
              <CircularProgress size={24} />

              <DialogContentText>{message[ownership.status]}</DialogContentText>
            </Stack>
          ) : ownership.status === "blocked" ? (
            <DialogContentText>
              The game is currently active in another browser tab or window. You
              can close this tab, or continue your adventure here without losing
              your progress.
            </DialogContentText>
          ) : null}

          {"error" in ownership && ownership.error && (
            <Alert severity="error">{ownership.error}</Alert>
          )}
        </Stack>
      </DialogContent>

      <DialogActions>
        <Button variant="contained" disabled={busy} onClick={onPlayHere}>
          Play here
        </Button>
      </DialogActions>
    </Dialog>
  );
}
