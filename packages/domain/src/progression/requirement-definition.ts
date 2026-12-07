import type { QuestStatus } from "../quests/quest-progress";

export interface FlagRequired {
  kind: "flag";
  flagId: string;
}

export interface QuestStatusRequirement {
  readonly kind: "quest-status";
  readonly questId: string;
  readonly status: QuestStatus;
}

export interface QuestReadyRequirement {
  readonly kind: "quest-ready";
  readonly questId: string;
}

export type RequirementDefinition =
  | FlagRequired
  | QuestStatusRequirement
  | QuestReadyRequirement;
