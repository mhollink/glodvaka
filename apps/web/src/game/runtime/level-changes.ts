import {
  levelForSkill,
  type SkillId,
  type SkillProgress,
} from "@glodvaka/domain";

export type LevelChanges = Readonly<Partial<Record<SkillId, SkillLevelChange>>>;

export interface SkillLevelChange {
  readonly previousLevel: number;
  readonly currentLevel: number;
}

export function getLevelChanges(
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
