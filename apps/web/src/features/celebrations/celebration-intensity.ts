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

export interface SkillMilestone {
  readonly skillId: SkillId;
  readonly level: number;
}

export interface Celebration {
  readonly intensity: CelebrationIntensity;
  /** Highest newly crossed milestone per skill, ordered highest first. */
  readonly milestones: readonly SkillMilestone[];
}

export function getLevelUpCelebration(changes: LevelChanges): Celebration {
  const milestones = Object.entries(changes)
    .flatMap(([skillId, change]) => {
      if (!change) return [];

      const milestone = MILESTONES.find(
        ({ level }) =>
          change.previousLevel < level && change.currentLevel >= level,
      );

      return milestone ? [{ skillId, level: milestone.level }] : [];
    })
    .sort((a, b) => b.level - a.level);

  const intensity =
    MILESTONES.find(({ level }) => level === milestones[0]?.level)?.intensity ??
    "normal";

  return { intensity, milestones };
}

export function getCelebrationIntensity(
  changes: LevelChanges,
): CelebrationIntensity {
  return getLevelUpCelebration(changes).intensity;
}
