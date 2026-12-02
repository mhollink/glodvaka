import { gameContent } from "@glodvaka/content";
import Alert from "@mui/material/Alert";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Dialog from "@mui/material/Dialog";
import DialogActions from "@mui/material/DialogActions";
import DialogContent from "@mui/material/DialogContent";
import DialogTitle from "@mui/material/DialogTitle";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import { LuRefreshCw } from "react-icons/lu";
import {
  selectDeathNotice,
  selectDismissRecoveryNotice,
  selectOfflineReport,
  selectRecoveryNotice,
  useGameStore,
} from "@/game";

export function SaveRecoveryDialog() {
  const notice = useGameStore(selectRecoveryNotice);
  const dismiss = useGameStore(selectDismissRecoveryNotice);

  const offlineReport = useGameStore(selectOfflineReport);
  const deathNotice = useGameStore(selectDeathNotice);

  if (!notice || offlineReport || deathNotice) return null;

  const isActivity = notice.kind === "activity-stopped";

  const subtitle = isActivity
    ? "Your activity was interrupted"
    : "Your journey was interrupted";

  const description = isActivity
    ? describeActivity(notice.activityId, notice.nodeId)
    : describeJourney(notice.destinationId);

  return (
    <Dialog
      open
      fullWidth
      maxWidth="xs"
      onClose={dismiss}
      aria-labelledby="save-recovery-title"
      aria-describedby="save-recovery-description"
    >
      <DialogTitle id="save-recovery-title">
        <Stack direction="row" spacing={2} sx={{ alignItems: "center" }}>
          <Box
            sx={{
              width: 48,
              height: 48,
              display: "grid",
              placeItems: "center",
              borderRadius: 2,
              bgcolor: "background.default",
              color: "warning.main",
              flexShrink: 0,
            }}
          >
            <LuRefreshCw size={28} aria-hidden />
          </Box>

          <Stack spacing={0}>
            <Typography variant="h6">The world has changed</Typography>

            <Typography variant="caption" color="textSecondary">
              {subtitle}
            </Typography>
          </Stack>
        </Stack>
      </DialogTitle>

      <DialogContent dividers>
        <Stack spacing={2.5}>
          <Typography id="save-recovery-description" variant="body2">
            {description}
          </Typography>

          <Alert severity="success">
            All previously earned experience, items, equipment and coins have
            been preserved.
          </Alert>

          <Typography variant="body2" color="textSecondary">
            You can select a new activity to continue your adventure.
          </Typography>
        </Stack>
      </DialogContent>

      <DialogActions sx={{ p: 2 }}>
        <Button fullWidth variant="contained" onClick={dismiss}>
          Continue adventure
        </Button>
      </DialogActions>
    </Dialog>
  );
}

function describeActivity(activityId: string, nodeId: string): string {
  const activity = gameContent.activities[activityId];
  const node = gameContent.locations[nodeId] ?? gameContent.sites[nodeId];

  const description = [
    activity?.name ?? "Your previous activity",
    node ? `at ${node.name}` : null,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    `${description} was stopped following a game update ` +
    "because the activity is no longer available or " +
    "its travel requirements have changed."
  );
}

function describeJourney(destinationId: string): string {
  const destination =
    gameContent.locations[destinationId] ?? gameContent.sites[destinationId];

  return (
    `Your journey to ${destination?.name ?? "your destination"} ` +
    "was cancelled because the world map has changed " +
    "following a game update."
  );
}
