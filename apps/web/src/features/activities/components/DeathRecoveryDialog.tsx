import Alert from "@mui/material/Alert";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Dialog from "@mui/material/Dialog";
import DialogActions from "@mui/material/DialogActions";
import DialogContent from "@mui/material/DialogContent";
import DialogTitle from "@mui/material/DialogTitle";
import Divider from "@mui/material/Divider";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import { gameContent } from "@runemark/content";
import { LuHeart, LuHouse, LuSkull } from "react-icons/lu";
import {
  selectDeathNotice,
  selectDismissDeathNotice,
  selectOfflineReport,
  useGameStore,
} from "@/game";

export function DeathRecoveryDialog() {
  const death = useGameStore(selectDeathNotice);
  const dismiss = useGameStore(selectDismissDeathNotice);
  const offlineReport = useGameStore(selectOfflineReport);

  if (!death || offlineReport) return null;

  const monster = gameContent.monsters[death.monsterId];

  const location =
    gameContent.locations[death.nodeId] ?? gameContent.sites[death.nodeId];

  const recoveryLocation = gameContent.locations[death.respawnLocationId];

  const recoveryName = recoveryLocation?.name ?? death.respawnLocationId;

  return (
    <Dialog
      open
      fullWidth
      maxWidth="xs"
      onClose={dismiss}
      aria-labelledby="death-recovery-title"
    >
      <DialogTitle id="death-recovery-title">
        <Stack direction="row" spacing={2} sx={{ alignItems: "center" }}>
          <Box
            sx={{
              width: 48,
              height: 48,
              display: "grid",
              placeItems: "center",
              borderRadius: 2,
              bgcolor: "background.default",
              color: "error.main",
            }}
          >
            <LuSkull size={28} aria-hidden />
          </Box>

          <Stack spacing={0}>
            <Typography variant="h6">You were defeated</Typography>

            <Typography variant="caption" color="textSecondary">
              {monster?.name ?? death.monsterId}
              {" · "}
              {location?.name ?? death.nodeId}
            </Typography>
          </Stack>
        </Stack>
      </DialogTitle>

      <DialogContent dividers>
        <Stack spacing={2.5}>
          <Typography variant="body2">
            You were brought back to safety. Your combat activity has ended.
          </Typography>

          <Divider />

          <Stack direction="row" spacing={1.5} sx={{ alignItems: "center" }}>
            <Box sx={{ display: "flex", color: "primary.main" }}>
              <LuHouse size={22} aria-hidden />
            </Box>

            <Typography variant="body2" color="textSecondary" sx={{ flex: 1 }}>
              Recovery location
            </Typography>

            <Typography variant="subtitle2">{recoveryName}</Typography>
          </Stack>

          <Stack direction="row" spacing={1.5} sx={{ alignItems: "center" }}>
            <Box sx={{ display: "flex", color: "success.main" }}>
              <LuHeart size={22} aria-hidden />
            </Box>

            <Typography variant="body2" color="textSecondary" sx={{ flex: 1 }}>
              Hitpoints
            </Typography>

            <Typography variant="subtitle2" color="success.main">
              Fully restored
            </Typography>
          </Stack>

          <Alert severity="info">
            All your equipment, items, coins and experience have been retained.
          </Alert>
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
