import type { ProductionActivityDefinition } from "@glodvaka/domain";

export const smithSilversteelBoots = {
  id: "smith-silversteel-boots",
  kind: "production",
  name: "Create Silversteel Boots",
  skillId: "smithing",
  durationMs: 30_000,
  experiencePerAction: 68,
  requiredFacility: ["forge"],
  requirements: [{ skillId: "smithing", level: 47 }],
  inputs: [{ itemId: "silversteel-ingot", quantity: 3 }],
  outputs: [{ itemId: "silversteel-boots", quantity: 1 }],
} satisfies ProductionActivityDefinition;
