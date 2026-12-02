import type { ProductionActivityDefinition } from "@glodvaka/domain";

export const smithSteelGreatSword = {
  id: "smith-steel-great-sword",
  kind: "production",
  name: "Create Steel Great Sword",
  skillId: "smithing",
  durationMs: 40_000,
  experiencePerAction: 71,
  requiredFacility: ["forge"],
  requirements: [{ skillId: "smithing", level: 38 }],
  inputs: [{ itemId: "steel-ingot", quantity: 5 }],
  outputs: [{ itemId: "steel-great-sword", quantity: 1 }],
} satisfies ProductionActivityDefinition;
