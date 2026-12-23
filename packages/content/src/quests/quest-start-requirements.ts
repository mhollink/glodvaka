import type { QuestDefinition, RequirementDefinition } from "@glodvaka/domain";

/** A quest offer must satisfy the same requirements as starting the quest. */
export function questStartRequirements(
  quest: QuestDefinition,
): readonly RequirementDefinition[] {
  return [
    { kind: "quest-status", questId: quest.id, status: "not-started" },
    ...(quest.requirements ?? []),
  ];
}

export function questComplete(quest: QuestDefinition): RequirementDefinition {
  return { kind: "quest-status", status: "completed", questId: quest.id };
}
