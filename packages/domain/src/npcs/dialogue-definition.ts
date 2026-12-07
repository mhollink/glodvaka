export interface SetFlagEffect {
  kind: "set-flag";
  flagId: string;
}

export interface FlagRequired {
  kind: "flag";
  flagId: string;
}

export type EffectDefinition = SetFlagEffect;
export type RequirementDefinition = FlagRequired;

export type ProgressionFlags = Readonly<Record<string, true>>;

export interface DialogueChoiceDefinition {
  readonly text: string;
  readonly nextNodeId: string;
  readonly requirements?: readonly RequirementDefinition[];
  readonly effects?: readonly EffectDefinition[];
}

export interface DialogueNodeDefinition {
  readonly text: string;
  readonly choices: readonly DialogueChoiceDefinition[];
  readonly onEnter?: readonly EffectDefinition[];
}

export interface DialogueDefinition {
  readonly entryNodeId: string;
  readonly nodes: Readonly<Record<string, DialogueNodeDefinition>>;
}
