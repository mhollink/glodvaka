import { gameContent } from "@glodvaka/content";
import { findShortestRoute } from "@glodvaka/engine";
import Button from "@mui/material/Button";
import Chip from "@mui/material/Chip";
import Tooltip from "@mui/material/Tooltip";
import { useMemo } from "react";
import { LuFootprints, LuMapPin } from "react-icons/lu";
import {
  selectHasActiveOperation,
  selectNodeId,
  selectTravelTo,
  useGameStore,
} from "@/game";
import { formatDuration } from "@/shared/utils/format-duration";
import { getTravelActionState } from "../travel-action-model";

interface Props {
  readonly nodeId: string;
  readonly label?: string;
  /** Open the destination even when no new journey needs to be started. */
  readonly onLocate?: () => void;
}

const travelStatusLabels = {
  traveling: "Traveling",
  "current-location": "Current location",
  departed: "Departed",
  unreachable: "Unreachable",
} as const;

export function TravelAction({ nodeId, label = "Travel", onLocate }: Props) {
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

  const action = getTravelActionState({
    currentNodeId,
    destinationNodeId: nodeId,
    travelingToNode,
    isTraveling,
    route,
  });

  if (action.status !== "available") {
    const statusLabel = travelStatusLabels[action.status];

    if (onLocate) {
      return (
        <Tooltip title={`${statusLabel}. View this location.`} arrow>
          <Button
            variant="outlined"
            size="small"
            startIcon={<LuMapPin size={16} aria-hidden />}
            onClick={onLocate}
          >
            {label}
            {action.status === "traveling" ? " · Traveling" : ""}
          </Button>
        </Tooltip>
      );
    }

    return (
      <Chip
        icon={
          action.status === "traveling" ? (
            <LuFootprints size={16} aria-hidden />
          ) : undefined
        }
        label={statusLabel}
        color={
          action.status === "traveling" || action.status === "current-location"
            ? "primary"
            : "default"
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
          : onLocate
            ? "Travel to and open this location."
            : "Travel to this location."
      }
      arrow
    >
      <Button
        variant="contained"
        size="small"
        startIcon={
          onLocate ? <LuMapPin size={16} /> : <LuFootprints size={16} />
        }
        onClick={() => {
          travelTo(nodeId);
          onLocate?.();
        }}
      >
        {label} · {formatDuration(action.durationMs)}
      </Button>
    </Tooltip>
  );
}
