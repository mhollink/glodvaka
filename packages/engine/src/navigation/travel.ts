import type { GameContent } from "@runemark/content";
import type { Character, TravelProgress } from "@runemark/domain";
import type { ActivityRuntime } from "../activities/shared/activity-runtime";
import { phaseAfterTravel } from "../activities/shared/activity-session";

export interface TravelLegResult {
  readonly character: Character;
  readonly travel: TravelProgress | null;
  readonly elapsedMs: number;
  readonly consumedMs: number;
}

export function locationForNode(
  content: GameContent,
  nodeId: string,
  previousLocationId: string,
): string {
  if (content.locations[nodeId]) return nodeId;
  if (content.sites[nodeId]) return previousLocationId;
  throw new Error(`Unknown travel node: ${nodeId}`);
}

export function advanceTravelLeg(
  content: GameContent,
  character: Character,
  travel: TravelProgress,
  elapsedMs: number,
  availableMs: number,
): TravelLegResult {
  const leg = travel.legs[travel.index];

  if (!leg || leg.fromId !== character.nodeId) {
    throw new Error("Invalid travel progress");
  }

  if (
    !Number.isSafeInteger(leg.durationMs) ||
    leg.durationMs <= 0 ||
    !Number.isSafeInteger(elapsedMs) ||
    elapsedMs < 0 ||
    elapsedMs >= leg.durationMs ||
    !Number.isSafeInteger(availableMs) ||
    availableMs < 0
  ) {
    throw new RangeError("Invalid travel timing");
  }

  const consumedMs = Math.min(availableMs, leg.durationMs - elapsedMs);

  const nextElapsedMs = elapsedMs + consumedMs;

  if (nextElapsedMs < leg.durationMs) {
    return {
      character,
      travel,
      elapsedMs: nextElapsedMs,
      consumedMs,
    };
  }

  const nextIndex = travel.index + 1;

  return {
    character: arriveAtNode(content, character, leg.toId),
    travel:
      nextIndex < travel.legs.length ? { ...travel, index: nextIndex } : null,
    elapsedMs: 0,
    consumedMs,
  };
}

export function advanceTravel(runtime: ActivityRuntime): void {
  const { phase, travel, elapsedMs } = runtime.session;

  if (phase !== "travel-to-bank" && phase !== "travel-to-activity") {
    throw new Error("Activity is not traveling");
  }

  if (!travel) {
    throw new Error("Missing travel progress");
  }

  const result = advanceTravelLeg(
    runtime.content,
    runtime.character,
    travel,
    elapsedMs,
    runtime.until - runtime.cursor,
  );

  runtime.cursor += result.consumedMs;
  runtime.character = result.character;

  runtime.session = {
    ...runtime.session,
    elapsedMs: result.elapsedMs,
    travel: result.travel,
    phase: result.travel ? phase : phaseAfterTravel(phase),
  };
}

function arriveAtNode(
  content: GameContent,
  character: Character,
  nodeId: string,
): Character {
  return {
    ...character,
    nodeId,
    locationId: locationForNode(content, nodeId, character.locationId),
  };
}
