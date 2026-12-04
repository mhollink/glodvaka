import { MAX_SKILL_LEVEL, type SkillId } from "@glodvaka/domain";
import type { LevelChanges } from "@/game";

export type CelebrationIntensity =
  | "normal"
  | "notable"
  | "major"
  | "epic"
  | "legendary";

const MILESTONES = [
  { level: MAX_SKILL_LEVEL, intensity: "legendary" },
  { level: 75, intensity: "epic" },
  { level: 50, intensity: "major" },
  { level: 25, intensity: "notable" },
] as const satisfies readonly {
  level: number;
  intensity: CelebrationIntensity;
}[];

export interface Celebration {
  readonly intensity: CelebrationIntensity;
  readonly milestone?: number;
  readonly skillIds: readonly SkillId[];
}

export function getLevelUpCelebration(changes: LevelChanges): Celebration {
  for (const milestone of MILESTONES) {
    const skillIds = Object.keys(changes).filter((skillId) => {
      const change = changes[skillId];
      return (
        change !== undefined &&
        change.previousLevel < milestone.level &&
        change.currentLevel >= milestone.level
      );
    });
    if (skillIds.length > 0) {
      return {
        intensity: milestone.intensity,
        milestone: milestone.level,
        skillIds,
      };
    }
  }
  return { intensity: "normal", skillIds: [] };
}

export function getCelebrationIntensity(
  changes: LevelChanges,
): CelebrationIntensity {
  return getLevelUpCelebration(changes).intensity;
}
