import {
  levelForSkill,
  type SkillId,
  type SkillProgress,
} from "@glodvaka/domain";
import type {
  GameEvent,
  SimulationResult,
  SimulationSummary,
} from "@glodvaka/engine";
import { MIN_OFFLINE_DURATION_MS } from "./runtime-config";

export interface SkillLevelChange {
  readonly previousLevel: number;
  readonly currentLevel: number;
}

export interface OfflineReport {
  readonly elapsedMs: number;
  readonly summary: SimulationSummary;
  readonly events: readonly GameEvent[];
  readonly levelChanges: Readonly<Partial<Record<SkillId, SkillLevelChange>>>;
}

export function createOfflineReport(
  result: SimulationResult,
  elapsedMs: number,
  previousSkills: SkillProgress,
): OfflineReport | null {
  const playerDefeated = result.events.some(
    (event) => event.type === "PLAYER_DEFEATED",
  );

  if (elapsedMs < MIN_OFFLINE_DURATION_MS && !playerDefeated) {
    return null;
  }

  if (!hasProgress(result)) {
    return null;
  }

  return {
    elapsedMs,
    summary: result.summary,
    events: result.events,
    levelChanges: getLevelChanges(
      previousSkills,
      result.state.character.skills,
    ),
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

function getLevelChanges(
  previousSkills: SkillProgress,
  currentSkills: SkillProgress,
): Readonly<Partial<Record<SkillId, SkillLevelChange>>> {
  return Object.fromEntries(
    Object.keys(currentSkills).flatMap((skillId) => {
      const previousLevel = levelForSkill(previousSkills, skillId);

      const currentLevel = levelForSkill(currentSkills, skillId);

      return currentLevel > previousLevel
        ? [
            [
              skillId,
              {
                previousLevel,
                currentLevel,
              },
            ] as const,
          ]
        : [];
    }),
  );
}
