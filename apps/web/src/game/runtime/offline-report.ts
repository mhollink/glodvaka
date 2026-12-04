import type { SkillProgress } from "@glodvaka/domain";
import type {
  GameEvent,
  SimulationResult,
  SimulationSummary,
} from "@glodvaka/engine";
import {
  getLevelChanges,
  type LevelChanges,
} from "@/game/runtime/level-changes.ts";
import { MIN_OFFLINE_DURATION_MS } from "./runtime-config";

export interface OfflineReport {
  readonly elapsedMs: number;
  readonly summary: SimulationSummary;
  readonly events: readonly GameEvent[];
  readonly levelChanges: LevelChanges;
}

export function createOfflineReport(
  result: SimulationResult,
  elapsedMs: number,
  previousSkills: SkillProgress,
): OfflineReport | null {
  const playerDefeated = result.events.some(
    (event) => event.type === "PLAYER_DEFEATED",
  );

  const levelChanges = getLevelChanges(
    previousSkills,
    result.state.character.skills,
  );

  const hasLevelChanges = Object.keys(levelChanges).length > 0;

  if (
    elapsedMs < MIN_OFFLINE_DURATION_MS &&
    !playerDefeated &&
    !hasLevelChanges
  ) {
    return null;
  }

  if (!hasProgress(result) && !hasLevelChanges) {
    return null;
  }

  return {
    elapsedMs,
    summary: result.summary,
    events: result.events,
    levelChanges,
  };
}

function hasProgress(result: SimulationResult): boolean {
  const { summary, events } = result;

  return (
    summary.completedActions > 0 ||
    summary.bankTrips > 0 ||
    summary.coinsGained > 0 ||
    Object.values(summary.itemsGained).some((quantity) => quantity > 0) ||
    Object.values(summary.itemsConsumed).some((quantity) => quantity > 0) ||
    Object.values(summary.itemsBanked).some((quantity) => quantity > 0) ||
    Object.values(summary.experienceGained).some((exp) => exp > 0) ||
    events.length > 0
  );
}
