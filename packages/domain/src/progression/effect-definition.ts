export interface SetFlagEffect {
  kind: "set-flag";
  flagId: string;
}

export type EffectDefinition = SetFlagEffect;
