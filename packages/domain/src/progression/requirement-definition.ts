import type { ItemQuantity } from "../items/item-quantity";
import type { QuestStatus } from "../quests/quest-progress";
import type { SkillId } from "../skills/skill";

export interface FlagRequired {
  kind: "flag";
  flagId: string;
}

export interface QuestStatusRequirement {
  readonly kind: "quest-status";
  readonly questId: string;
  readonly status: QuestStatus;
  readonly description?: string;
}

export interface QuestReadyRequirement {
  readonly kind: "quest-ready";
  readonly questId: string;
}

export interface QuestStageRequirement {
  readonly kind: "quest-stage";
  readonly questId: string;
  readonly stageId: string;
}

export interface QuestObjectiveReadyRequirement {
  readonly kind: "quest-objective-ready";
  readonly questId: string;
  readonly objectiveId: string;
}

export interface SkillLevelRequirement {
  readonly kind: "skill-level";
  readonly skillId: SkillId;
  readonly level: number;
}

export interface HasItemsRequirement {
  readonly kind: "has-items";
  readonly items: readonly ItemQuantity[];
}

export type RequirementDefinition =
  | FlagRequired
  | QuestStatusRequirement
  | QuestReadyRequirement
  | QuestStageRequirement
  | QuestObjectiveReadyRequirement
  | SkillLevelRequirement
  | HasItemsRequirement;
