import type { ItemQuantity } from "../items/item-quantity";
import type { RequirementDefinition } from "../progression/requirement-definition";
import type { SkillId } from "../skills/skill";
import type { QuestObjectiveDefinition } from "./quest-objective";

export interface QuestExperienceReward {
  readonly skillId: SkillId;
  readonly amount: number;
}

export interface QuestRewards {
  readonly coins?: number;
  readonly experience?: readonly QuestExperienceReward[];
  readonly items?: readonly ItemQuantity[];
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
  readonly startNpcId: string;
  readonly completionNpcId: string;
  readonly requirements?: readonly RequirementDefinition[];
  readonly objectives: readonly QuestObjectiveDefinition[];
  readonly stages?: readonly QuestStageDefinition[];
  readonly journal: readonly string[];
  readonly rewards: QuestRewards;
}
