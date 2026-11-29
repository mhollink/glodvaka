import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import LinearProgress from "@mui/material/LinearProgress";
import Paper from "@mui/material/Paper";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import { gameContent } from "@runemark/content";
import type { TravelSession } from "@runemark/domain";
import { routeDuration } from "@runemark/engine";
import { LuFootprints } from "react-icons/lu";
import { formatDuration } from "@/shared/utils/format-duration";

interface Props {
  readonly session: TravelSession;
  readonly onStop: () => void;
}

function nodeName(nodeId: string): string {
  return (
    gameContent.locations[nodeId]?.name ??
    gameContent.sites[nodeId]?.name ??
    nodeId
  );
}

export function ActiveTravel({ session, onStop }: Props) {
  const { destinationId, elapsedMs, travel } = session;
  const { legs, index } = travel;

  const totalMs = routeDuration(legs);

  const remainingMs = Math.max(0, routeDuration(legs.slice(index)) - elapsedMs);

  const progress =
    totalMs > 0 ? ((totalMs - remainingMs) / totalMs) * 100 : 100;

  const destination =
    gameContent.locations[destinationId] ?? gameContent.sites[destinationId];

  const region = destination
    ? gameContent.regions[destination.regionId]
    : undefined;

  const nextNodeId = legs[index]?.toId ?? destinationId;

  return (
    <Paper
      component="section"
      aria-label="Active travel"
      variant="outlined"
      sx={{ p: 1.5 }}
    >
      <Stack spacing={1.5}>
        <Stack direction="row" spacing={1.5} sx={{ alignItems: "center" }}>
          <Box
            sx={{
              width: 44,
              height: 44,
              borderRadius: 1.5,
              bgcolor: "action.selected",
              color: "primary.main",
              display: "grid",
              placeItems: "center",
              flexShrink: 0,
            }}
          >
            <LuFootprints size={26} aria-hidden />
          </Box>

          <Box sx={{ flex: 1, minWidth: 0 }}>
            <Typography variant="subtitle2" noWrap sx={{ fontWeight: 600 }}>
              Travel to {nodeName(destinationId)}
            </Typography>

            <Typography variant="caption" color="textSecondary">
              {region?.name}
            </Typography>
          </Box>

          <Button
            variant="outlined"
            color="error"
            size="small"
            onClick={onStop}
          >
            Stop
          </Button>
        </Stack>

        <Stack direction="row" sx={{ justifyContent: "space-between" }}>
          <Typography variant="caption" color="textSecondary">
            Traveling to {nodeName(nextNodeId)}
          </Typography>

          <Typography variant="caption" color="textSecondary">
            {formatDuration(remainingMs)} remaining
          </Typography>
        </Stack>

        <LinearProgress
          variant="determinate"
          value={progress}
          aria-label="Journey progress"
        />
      </Stack>
    </Paper>
  );
}
