import { gameContent } from "@glodvaka/content";
import { combatStyleDefinitions, DEFAULT_COMBAT_STYLE } from "@glodvaka/domain";
import Alert from "@mui/material/Alert";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import IconButton from "@mui/material/IconButton";
import Paper from "@mui/material/Paper";
import Stack from "@mui/material/Stack";
import { useTheme } from "@mui/material/styles";
import Tooltip from "@mui/material/Tooltip";
import Typography from "@mui/material/Typography";
import useMediaQuery from "@mui/material/useMediaQuery";
import { useState } from "react";
import { LuActivity, LuChevronDown, LuChevronUp } from "react-icons/lu";
import { Link } from "react-router";
import {
  selectActiveActivity,
  selectCharacter,
  selectStandaloneTravel,
  selectStopActivity,
  useGameStore,
} from "@/game";
import { getActivityTimeline, getNodeName } from "../activity-timeline";
import { getCombatEncounterPresentation } from "../combat-encounter-presentation";
import { ActiveTravel } from "./ActiveTravel";
import { ActivityBackpackStatus } from "./ActivityBackpackStatus";
import { ActivityIcon } from "./ActivityIcon";
import { ActivityPhaseProgress } from "./ActivityPhaseProgress";
import { ActivityTimeline } from "./ActivityTimeline";
import { CombatEncounter } from "./CombatEncounter";

export function ActiveActivity() {
  const session = useGameStore(selectActiveActivity);
  const character = useGameStore(selectCharacter);
  const travel = useGameStore(selectStandaloneTravel);
  const stopActivity = useGameStore(selectStopActivity);

  const theme = useTheme();
  const desktop = useMediaQuery(theme.breakpoints.up("md"));

  const [preferredExpanded, setPreferredExpanded] = useState<boolean | null>(
    null,
  );

  const expanded = preferredExpanded ?? desktop;

  if (travel) {
    return <ActiveTravel session={travel} onStop={stopActivity} />;
  }

  if (!session || !character) {
    return <IdleActivity />;
  }

  const activity = gameContent.activities[session.activityId];

  if (!activity) {
    return (
      <Alert
        severity="error"
        action={
          <Button color="inherit" size="small" onClick={stopActivity}>
            Stop
          </Button>
        }
      >
        Unknown active activity.
      </Alert>
    );
  }

  const isCombat = activity.kind === "combat";
  const blocked = session.status === "blocked";

  const destination = getNodeName(gameContent, session.nodeId);

  const styleName = isCombat
    ? combatStyleDefinitions[session.combatStyle ?? DEFAULT_COMBAT_STYLE].name
    : undefined;

  const encounter =
    activity.kind === "combat"
      ? getCombatEncounterPresentation(
          character,
          session,
          activity,
          gameContent,
        )
      : null;

  const stages = expanded
    ? getActivityTimeline(gameContent, session, activity, character.nodeId)
    : [];

  return (
    <Paper
      component="section"
      aria-label="Active activity"
      variant="outlined"
      sx={{
        p: 1.5,
        maxHeight: {
          xs: "45dvh",
          md: "55dvh",
        },
        overflowY: "auto",
      }}
    >
      <Stack spacing={1.5}>
        <Stack direction="row" spacing={1.5} sx={{ alignItems: "center" }}>
          <Box
            sx={{
              width: 44,
              height: 44,
              borderRadius: 1.5,
              bgcolor: "action.selected",
              display: "grid",
              placeItems: "center",
              flexShrink: 0,
            }}
          >
            <ActivityIcon activity={activity} />
          </Box>

          <Box sx={{ flex: 1, minWidth: 0 }}>
            <Typography variant="subtitle2" noWrap sx={{ fontWeight: 600 }}>
              {activity.name}
            </Typography>

            <Typography
              variant="caption"
              color="textSecondary"
              noWrap
              sx={{ display: "block" }}
            >
              {destination}

              {styleName && ` · ${styleName}`}
            </Typography>
          </Box>

          <Tooltip title={expanded ? "Collapse activity" : "Expand activity"}>
            <IconButton
              size="small"
              aria-expanded={expanded}
              aria-label={expanded ? "Collapse activity" : "Expand activity"}
              onClick={() => setPreferredExpanded(!expanded)}
            >
              {expanded ? (
                <LuChevronUp size={20} />
              ) : (
                <LuChevronDown size={20} />
              )}
            </IconButton>
          </Tooltip>

          <Button
            variant="outlined"
            color="error"
            size="small"
            onClick={stopActivity}
          >
            Stop
          </Button>
        </Stack>

        {expanded && <ActivityTimeline stages={stages} combat={isCombat} />}

        {!encounter && (
          <ActivityPhaseProgress
            session={session}
            activity={activity}
            equipment={character.equipment}
          />
        )}

        {blocked && (
          <Alert severity="warning">
            This activity can no longer continue.
          </Alert>
        )}

        {encounter && (
          <CombatEncounter encounter={encounter} expanded={expanded} />
        )}

        {expanded && !blocked && (
          <ActivityBackpackStatus backpack={character.backpack} />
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
