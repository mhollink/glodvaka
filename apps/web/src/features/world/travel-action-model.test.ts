import type { TravelLeg } from "@glodvaka/domain";
import { describe, expect, it } from "vitest";
import { getTravelActionState } from "./travel-action-model";

const route: readonly TravelLeg[] = [
  { routeId: "road", fromId: "oakridge", toId: "eldenvik", durationMs: 1200 },
];

const input = {
  currentNodeId: "oakridge",
  destinationNodeId: "eldenvik",
  travelingToNode: false,
  isTraveling: false,
  route,
};

describe("travel action state", () => {
  it("offers travel to a reachable destination", () => {
    expect(getTravelActionState(input)).toEqual({
      status: "available",
      durationMs: 1200,
    });
  });

  it("does not offer travel when already at the destination", () => {
    expect(
      getTravelActionState({ ...input, currentNodeId: "eldenvik", route: [] }),
    ).toEqual({ status: "current-location" });
  });

  it("does not offer to restart an ongoing trip to the destination", () => {
    expect(
      getTravelActionState({
        ...input,
        isTraveling: true,
        travelingToNode: true,
      }),
    ).toEqual({ status: "traveling" });
  });

  it("does not treat a node that the player is leaving as their current location", () => {
    expect(
      getTravelActionState({
        ...input,
        isTraveling: true,
        currentNodeId: "eldenvik",
        route: [],
      }),
    ).toEqual({ status: "departed" });
  });

  it("does not offer travel to an unreachable location", () => {
    expect(getTravelActionState({ ...input, route: null })).toEqual({
      status: "unreachable",
    });
  });
});
