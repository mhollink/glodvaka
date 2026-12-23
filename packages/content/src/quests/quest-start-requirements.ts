import type {
  QuestDefinition,
  QuestStatusRequirement,
  RequirementDefinition,
} from "@glodvaka/domain";

/** A quest offer must satisfy the same requirements as starting the quest. */
export function questStartRequirements(
  quest: QuestDefinition,
): readonly RequirementDefinition[] {
  return [
    { kind: "quest-status", questId: quest.id, status: "not-started" },
    ...(quest.requirements ?? []),
  ];
}

export function questComplete(quest: QuestDefinition): QuestStatusRequirement {
  return { kind: "quest-status", status: "completed", questId: quest.id };
}

export function minimalSkillLevel(
  skillId: string,
  level: number,
): RequirementDefinition {
  return {
    kind: "skill-level",
    skillId,
    level: Math.min(Math.max(level, 1), 99),
  };
}
