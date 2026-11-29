import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import LinearProgress from "@mui/material/LinearProgress";
import Paper from "@mui/material/Paper";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import { gameContent } from "@runemark/content";
import { LuActivity, LuSwords } from "react-icons/lu";
import { Link } from "react-router";
import { ActiveTravel } from "@/features/activities/components/ActiveTravel.tsx";
import {
  selectActiveActivity,
  selectStandaloneTravel,
  selectStopActivity,
  useGameStore,
} from "@/game";
import { GameIcon } from "@/shared/icons/GameIcon";
import { formatDuration } from "@/shared/utils/format-duration";
import { getActivityPresentation } from "../activity-presentation";

export function ActiveActivity() {
  const session = useGameStore(selectActiveActivity);
  const travel = useGameStore(selectStandaloneTravel);
  const stopActivity = useGameStore(selectStopActivity);

  if (travel) {
    return <ActiveTravel session={travel} onStop={stopActivity} />;
  }

  if (!session) {
    return <IdleActivity />;
  }

  const activity = gameContent.activities[session.activityId];

  const node =
    gameContent.locations[session.nodeId] ?? gameContent.sites[session.nodeId];

  const skill =
    activity && activity.kind !== "combat"
      ? gameContent.skills[activity.skillId]
      : undefined;

  const presentation = getActivityPresentation(session, activity);

  const blocked = session.status === "blocked";
  const traveling =
    session.phase === "travel-to-bank" ||
    session.phase === "travel-to-activity";

  return (
    <Paper
      component="section"
      aria-label="Active activity"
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
            {activity?.kind === "combat" ? (
              <LuSwords size={30} aria-hidden />
            ) : (
              <GameIcon icon={skill?.icon} size={30} />
            )}
          </Box>

          <Box sx={{ flex: 1, minWidth: 0 }}>
            <Typography variant="subtitle2" noWrap sx={{ fontWeight: 600 }}>
              {activity?.name ?? session.activityId}
            </Typography>

            <Typography
              variant="caption"
              color="textSecondary"
              noWrap
              sx={{ display: "block" }}
            >
              {node?.name ?? session.nodeId}
            </Typography>
          </Box>

          <Button
            variant="outlined"
            color="error"
            size="small"
            onClick={stopActivity}
          >
            Stop
          </Button>
        </Stack>

        <Stack direction="row" sx={{ justifyContent: "space-between" }}>
          <Typography
            variant="caption"
            color={blocked ? "warning.main" : "textSecondary"}
          >
            {presentation.label}
          </Typography>

          {presentation.remainingMs !== null && (
            <Typography variant="caption" color="textSecondary">
              {traveling ? "Next stop: " : ""}
              {formatDuration(presentation.remainingMs)}
              {!traveling && " remaining"}
            </Typography>
          )}
        </Stack>

        {presentation.progress !== null && (
          <LinearProgress
            variant="determinate"
            value={presentation.progress}
            color={session.phase === "working" ? "success" : "primary"}
            aria-label={presentation.label}
          />
        )}
      </Stack>
    </Paper>
  );
}

function IdleActivity() {
  return (
    <Paper
      component="section"
      aria-label="Active activity"
      variant="outlined"
      sx={{ p: 1.5 }}
    >
      <Stack direction="row" spacing={1.5} sx={{ alignItems: "center" }}>
        <Box
          sx={{
            display: "flex",
            color: "text.secondary",
          }}
        >
          <LuActivity size={24} aria-hidden />
        </Box>

        <Box sx={{ flex: 1 }}>
          <Typography variant="body2">No active activity</Typography>

          <Typography variant="caption" color="textSecondary">
            Select an activity to begin.
          </Typography>
        </Box>

        <Button component={Link} to="/skills" size="small">
          Skills
        </Button>
      </Stack>
    </Paper>
  );
}
