export interface FlagRequired {
  kind: "flag";
  flagId: string;
}

export type RequirementDefinition = FlagRequired;
