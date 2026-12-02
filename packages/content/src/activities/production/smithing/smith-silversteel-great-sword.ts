import type { ProductionActivityDefinition } from "@glodvaka/domain";

export const smithSilversteelGreatSword = {
  id: "smith-silversteel-great-sword",
  kind: "production",
  name: "Create Silversteel Great Sword",
  skillId: "smithing",
  durationMs: 40_000,
  experiencePerAction: 93,
  requiredFacility: ["forge"],
  requirements: [{ skillId: "smithing", level: 48 }],
  inputs: [{ itemId: "silversteel-ingot", quantity: 5 }],
  outputs: [{ itemId: "silversteel-great-sword", quantity: 1 }],
} satisfies ProductionActivityDefinition;
