import type { ItemQuantity } from "../items/item-quantity";
import type { RequirementDefinition } from "../progression/requirement-definition";
import type { SkillId } from "../skills/skill";
import type { QuestObjectiveDefinition } from "./quest-objective";
import type { QuestWeight } from "./quest-weight";

export interface QuestExperienceReward {
  readonly skillId: SkillId;
  readonly amount: number;
}

export interface QuestItemReward extends ItemQuantity {
  /** Granted through dialogue during the quest. */
  readonly givenDuringQuest?: boolean;
}

export interface QuestRewards {
  readonly coins?: number;
  readonly experience?: readonly QuestExperienceReward[];
  readonly items?: readonly QuestItemReward[];
  readonly unlocks?: readonly string[];
}

export interface QuestStageDefinition {
  readonly id: string;
  readonly title: string;
  readonly objectiveIds: readonly string[];
  readonly guidance?: string;
}

export interface QuestDefinition {
  readonly id: string;
  readonly name: string;
  readonly description: string;
  readonly questPoints: QuestWeight;
  readonly startNpcId: string;
  readonly completionNpcId: string;
  readonly requirements?: readonly RequirementDefinition[];
  readonly objectives: readonly QuestObjectiveDefinition[];
  readonly stages?: readonly QuestStageDefinition[];
  readonly journal: readonly string[];
  readonly rewards: QuestRewards;
}
