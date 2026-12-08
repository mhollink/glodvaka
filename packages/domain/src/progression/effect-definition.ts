export interface SetFlagEffect {
  kind: "set-flag";
  flagId: string;
}

export interface StartQuestEffect {
  readonly kind: "start-quest";
  readonly questId: string;
}

export interface CompleteQuestEffect {
  readonly kind: "complete-quest";
  readonly questId: string;
}

export interface CompleteObjectiveEffect {
  readonly kind: "complete-objective";
  readonly questId: string;
  readonly objectiveId: string;
}

export type EffectDefinition =
  | SetFlagEffect
  | StartQuestEffect
  | CompleteObjectiveEffect
  | CompleteQuestEffect;
