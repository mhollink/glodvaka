import type { SkillId } from "./skill";
import { levelForSkill, type SkillProgress } from "./skill-progress";

export interface SkillRequirement {
  readonly skillId: SkillId;
  readonly level: number;
}

export function getUnmetSkillRequirements(
  progress: SkillProgress,
  requirements: readonly SkillRequirement[] = [],
): readonly SkillRequirement[] {
  return requirements.filter(
    (requirement) =>
      levelForSkill(progress, requirement.skillId) < requirement.level,
  );
}
