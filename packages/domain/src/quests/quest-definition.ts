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
}

export interface QuestDefinition {
  readonly id: string;
  readonly name: string;
  readonly description: string;
  readonly startNpcId: string;
  readonly completionNpcId: string;
  readonly requirements?: readonly RequirementDefinition[];
  readonly objectives: readonly QuestObjectiveDefinition[];
  readonly journal: readonly string[];
  readonly rewards: QuestRewards;
}
