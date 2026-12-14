import type { GameContent } from "@glodvaka/content";
import {
  type GameSave,
  levelForSkill,
  type RequirementDefinition,
} from "@glodvaka/domain";
import { isQuestObjectiveReady } from "../quests/complete-quest-objective";
import { getAvailableQuestItemQuantity } from "../quests/quest-objectives";
import { isQuestReady } from "../quests/quest-readiness";
import { getActiveQuestStage } from "../quests/quest-stages";
import { getQuestStatus } from "../quests/quest-status";

export function meetsRequirement(
  state: GameSave,
  requirement: RequirementDefinition,
  content: GameContent,
): boolean {
  switch (requirement.kind) {
    case "quest-status":
      return (
        Object.hasOwn(content.quests, requirement.questId) &&
        getQuestStatus(state, requirement.questId) === requirement.status
      );
    case "quest-ready":
      return isQuestReady(state, requirement.questId, content);
    case "quest-stage": {
      const quest = Object.hasOwn(content.quests, requirement.questId)
        ? content.quests[requirement.questId]
        : undefined;
      return (
        quest !== undefined &&
        getActiveQuestStage(state, quest)?.id === requirement.stageId
      );
    }
    case "quest-objective-ready": {
      const quest = Object.hasOwn(content.quests, requirement.questId)
        ? content.quests[requirement.questId]
        : undefined;
      return (
        quest !== undefined &&
        isQuestObjectiveReady(state, quest, requirement.objectiveId)
      );
    }
    case "flag":
      return (
        Object.hasOwn(state.progressionFlags, requirement.flagId) &&
        state.progressionFlags[requirement.flagId] === true
      );
    case "skill-level":
      return (
        Object.hasOwn(content.skills, requirement.skillId) &&
        levelForSkill(state.character.skills, requirement.skillId) >=
          requirement.level
      );

    case "has-items":
      return requirement.items.every(
        ({ itemId, quantity }) =>
          Object.hasOwn(content.items, itemId) &&
          getAvailableQuestItemQuantity(state, itemId) >= quantity,
      );
  }
}

export function meetsRequirements(
  state: GameSave,
  requirements: readonly RequirementDefinition[] | undefined,
  content: GameContent,
): boolean {
  return (
    requirements?.every((requirement) =>
      meetsRequirement(state, requirement, content),
    ) ?? true
  );
}
