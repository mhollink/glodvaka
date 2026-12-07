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

export type EffectDefinition =
  | SetFlagEffect
  | StartQuestEffect
  | CompleteQuestEffect;
