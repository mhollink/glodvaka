import { gameContent } from "@glodvaka/content";
import { findShortestRoute, routeDuration } from "@glodvaka/engine";
import Button from "@mui/material/Button";
import Chip from "@mui/material/Chip";
import Tooltip from "@mui/material/Tooltip";
import { useMemo } from "react";
import { LuFootprints } from "react-icons/lu";
import {
  selectHasActiveOperation,
  selectNodeId,
  selectTravelTo,
  useGameStore,
} from "@/game";
import { formatDuration } from "@/shared/utils/format-duration";

interface Props {
  readonly nodeId: string;
  readonly label?: string;
}

export function TravelAction({ nodeId, label = "Travel" }: Props) {
  const currentNodeId = useGameStore(selectNodeId);
  const travelTo = useGameStore(selectTravelTo);

  const hasActiveOperation = useGameStore(selectHasActiveOperation);

  const travelingToNode = useGameStore((state) => {
    const game = state.game;

    if (game?.standaloneTravel?.destinationId === nodeId) {
      return true;
    }

    const activity = game?.activeActivity;

    return (
      activity?.status === "running" &&
      activity.phase === "travel-to-activity" &&
      activity.nodeId === nodeId
    );
  });

  const isTraveling = useGameStore((state) => {
    const game = state.game;

    return (
      game?.standaloneTravel !== undefined ||
      (game?.activeActivity?.status === "running" &&
        game.activeActivity.travel !== null)
    );
  });

  const route = useMemo(
    () =>
      currentNodeId
        ? findShortestRoute(gameContent, currentNodeId, nodeId)
        : null,
    [currentNodeId, nodeId],
  );

  if (travelingToNode) {
    return (
      <Chip
        icon={<LuFootprints size={16} aria-hidden />}
        label="Traveling"
        color="primary"
        variant="outlined"
        size="small"
      />
    );
  }

  if (currentNodeId === nodeId && !isTraveling) {
    return (
      <Chip
        label="Current location"
        color="primary"
        variant="outlined"
        size="small"
      />
    );
  }

  if (!route || route.length === 0) {
    return (
      <Chip
        label={
          isTraveling && currentNodeId === nodeId ? "Departed" : "Unreachable"
        }
        variant="outlined"
        size="small"
      />
    );
  }

  return (
    <Tooltip
      title={
        hasActiveOperation
          ? "Traveling will replace your current activity or journey."
          : "Travel to this location."
      }
      arrow
    >
      <Button
        variant="contained"
        size="small"
        startIcon={<LuFootprints size={16} />}
        onClick={() => travelTo(nodeId)}
      >
        {label} · {formatDuration(routeDuration(route))}
      </Button>
    </Tooltip>
  );
}
