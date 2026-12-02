import type { ProductionActivityDefinition } from "@glodvaka/domain";

export const smithSilversteelLongSword = {
  id: "smith-silversteel-long-sword",
  kind: "production",
  name: "Create Silversteel Long Sword",
  skillId: "smithing",
  durationMs: 25_000,
  experiencePerAction: 50,
  requiredFacility: ["forge"],
  requirements: [{ skillId: "smithing", level: 42 }],
  inputs: [{ itemId: "silversteel-ingot", quantity: 3 }],
  outputs: [{ itemId: "silversteel-long-sword", quantity: 1 }],
} satisfies ProductionActivityDefinition;
