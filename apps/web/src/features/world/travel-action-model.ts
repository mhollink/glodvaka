import type { TravelLeg } from "@glodvaka/domain";
import { routeDuration } from "@glodvaka/engine";

interface TravelActionInput {
  readonly currentNodeId: string | undefined;
  readonly destinationNodeId: string;
  readonly travelingToNode: boolean;
  readonly isTraveling: boolean;
  readonly route: readonly TravelLeg[] | null;
}

type TravelActionState =
  | { readonly status: "available"; readonly durationMs: number }
  | {
      readonly status:
        | "traveling"
        | "current-location"
        | "departed"
        | "unreachable";
    };

export function getTravelActionState({
  currentNodeId,
  destinationNodeId,
  travelingToNode,
  isTraveling,
  route,
}: TravelActionInput): TravelActionState {
  // Do not restart a trip that is already taking the player to the NPC.
  if (travelingToNode) return { status: "traveling" };

  if (currentNodeId === destinationNodeId && !isTraveling) {
    return { status: "current-location" };
  }

  if (!route || route.length === 0) {
    return {
      status:
        isTraveling && currentNodeId === destinationNodeId
          ? "departed"
          : "unreachable",
    };
  }

  return { status: "available", durationMs: routeDuration(route) };
}
