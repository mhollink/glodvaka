import type { ProductionActivityDefinition } from "@glodvaka/domain";

export const smithFrostsilverGreatSword = {
  id: "smith-frostsilver-great-sword",
  kind: "production",
  name: "Create Frostsilver Great Sword",
  skillId: "smithing",
  durationMs: 40_000,
  experiencePerAction: 159,
  requiredFacility: ["forge"],
  requirements: [{ skillId: "smithing", level: 68 }],
  inputs: [{ itemId: "frostsilver-ingot", quantity: 5 }],
  outputs: [{ itemId: "frostsilver-great-sword", quantity: 1 }],
} satisfies ProductionActivityDefinition;
