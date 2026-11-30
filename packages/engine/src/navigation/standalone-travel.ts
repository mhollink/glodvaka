import type { GameContent } from "@glodvaka/content";
import type { GameSave, TravelSession } from "@glodvaka/domain";
import { createActivitySummary } from "../activities/shared/activity-summary";
import type { SimulationResult } from "../simulation-types";
import { findShortestRoute } from "./find-route";
import { advanceTravelLeg } from "./travel";

export function createTravelSession(
  content: GameContent,
  fromId: string,
  destinationId: string,
): TravelSession | null {
  const legs = findShortestRoute(content, fromId, destinationId);

  if (legs === null) {
    throw new Error(`No accessible route to ${destinationId}.`);
  }

  if (legs.length === 0) {
    return null;
  }

  return {
    destinationId,
    elapsedMs: 0,
    travel: {
      legs,
      index: 0,
    },
  };
}

export function simulateStandaloneTravel(
  state: GameSave,
  content: GameContent,
  until: number,
): SimulationResult {
  const { standaloneTravel: initialSession, ...remainingState } = state;

  if (!initialSession) {
    throw new Error("No standalone travel session");
  }

  let session: TravelSession | null = initialSession;
  let character = state.character;
  let cursor = state.lastSimulatedAt;

  while (session && cursor < until) {
    const result = advanceTravelLeg(
      content,
      character,
      session.travel,
      session.elapsedMs,
      until - cursor,
    );

    character = result.character;
    cursor += result.consumedMs;

    session = result.travel
      ? {
          ...session,
          elapsedMs: result.elapsedMs,
          travel: result.travel,
        }
      : null;
  }

  return {
    state: {
      ...remainingState,
      character,
      lastSimulatedAt: until,
      ...(session ? { standaloneTravel: session } : {}),
    },
    summary: createActivitySummary(),
    events: [],
  };
}
