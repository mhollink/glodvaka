import type { ProductionActivityDefinition } from "@glodvaka/domain";

export const smithEmbersteelGreatSword = {
  id: "smith-embersteel-great-sword",
  kind: "production",
  name: "Create Embersteel Great Sword",
  skillId: "smithing",
  durationMs: 40_000,
  experiencePerAction: 237,
  requiredFacility: ["forge"],
  requirements: [{ skillId: "smithing", level: 83 }],
  inputs: [{ itemId: "embersteel-ingot", quantity: 5 }],
  outputs: [{ itemId: "embersteel-great-sword", quantity: 1 }],
} satisfies ProductionActivityDefinition;
