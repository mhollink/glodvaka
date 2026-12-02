import type { ProductionActivityDefinition } from "@glodvaka/domain";

export const smithSilversteelGauntlets = {
  id: "smith-silversteel-gauntlets",
  kind: "production",
  name: "Create Silversteel Gauntlets",
  skillId: "smithing",
  durationMs: 30_000,
  experiencePerAction: 68,
  requiredFacility: ["forge"],
  requirements: [{ skillId: "smithing", level: 47 }],
  inputs: [{ itemId: "silversteel-ingot", quantity: 2 }],
  outputs: [{ itemId: "silversteel-gauntlets", quantity: 1 }],
} satisfies ProductionActivityDefinition;
