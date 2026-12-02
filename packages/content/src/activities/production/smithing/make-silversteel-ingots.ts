import type { ProductionActivityDefinition } from "@glodvaka/domain";

export const makeSilversteelIngots = {
  id: "melt-silversteel-ingots",
  kind: "production",
  name: "Make Silversteel Ingots",
  skillId: "smithing",
  durationMs: 25_000,
  experiencePerAction: 47,
  requiredFacility: ["forge"],
  requirements: [{ skillId: "smithing", level: 40 }],
  inputs: [
    { itemId: "steel-ingot", quantity: 1 },
    { itemId: "silver-ore", quantity: 1 },
  ],
  outputs: [{ itemId: "silversteel-ingot", quantity: 1 }],
} satisfies ProductionActivityDefinition;
