import { gameContent } from "@glodvaka/content";
import type {
  ActivityDefinition,
  ActivitySession,
  Equipment,
} from "@glodvaka/domain";
import LinearProgress from "@mui/material/LinearProgress";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import { formatDuration } from "@/shared/utils/format-duration";
import { getActivityPresentation } from "../activity-presentation";
import { getJourneyProgress, getNodeName } from "../activity-timeline";

interface Props {
  readonly session: ActivitySession;
  readonly activity: ActivityDefinition;
  readonly equipment: Equipment;
}

export function ActivityPhaseProgress({ session, activity, equipment }: Props) {
  const presentation = getActivityPresentation(session, activity, equipment);
  const journey = getJourneyProgress(session);
  const progress = journey?.progress ?? presentation.progress;
  const remainingMs = journey?.remainingMs ?? presentation.remainingMs;
  const destination = session.travel?.legs.at(-1)?.toId;
  const nextStop = session.travel?.legs[session.travel.index]?.toId;
  const restocking =
    activity.kind === "production" ||
    (activity.kind === "combat" && !!session.food);

  let label = presentation.label;

  if (destination && session.status === "running") {
    const verb =
      session.phase === "travel-to-activity" && session.hasStartedWork
        ? "Returning to"
        : "Traveling to";

    label = `${verb} ${getNodeName(gameContent, destination)}`;
  }

  if (session.phase === "banking" && session.status === "running") {
    label = restocking
      ? "Depositing and preparing supplies"
      : "Depositing resources";
  }

  return (
    <Stack spacing={0.75}>
      <Stack
        direction="row"
        spacing={2}
        sx={{ justifyContent: "space-between" }}
      >
        <Typography
          variant="caption"
          color={
            session.status === "blocked" ? "warning.main" : "textSecondary"
          }
        >
          {label}
        </Typography>

        {remainingMs !== null && (
          <Typography
            variant="caption"
            color="textSecondary"
            sx={{
              whiteSpace: "nowrap",
              fontVariantNumeric: "tabular-nums",
            }}
          >
            {formatDuration(remainingMs)} remaining
          </Typography>
        )}
      </Stack>

      {progress !== null && (
        <LinearProgress
          variant="determinate"
          value={progress}
          color={session.phase === "working" ? "success" : "primary"}
          aria-label={label}
        />
      )}

      {nextStop && destination !== nextStop && (
        <Typography variant="caption" color="textSecondary">
          Next stop: {getNodeName(gameContent, nextStop)}
        </Typography>
      )}
    </Stack>
  );
}
