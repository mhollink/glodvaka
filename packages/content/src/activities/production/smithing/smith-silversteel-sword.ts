import type { ProductionActivityDefinition } from "@glodvaka/domain";

export const smithSilversteelSword = {
  id: "smith-silversteel-sword",
  kind: "production",
  name: "Create Silversteel Short Sword",
  skillId: "smithing",
  durationMs: 20_000,
  experiencePerAction: 39,
  requiredFacility: ["forge"],
  requirements: [{ skillId: "smithing", level: 41 }],
  inputs: [{ itemId: "silversteel-ingot", quantity: 2 }],
  outputs: [{ itemId: "silversteel-sword", quantity: 1 }],
} satisfies ProductionActivityDefinition;
