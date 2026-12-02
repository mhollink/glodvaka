import type { ProductionActivityDefinition } from "@glodvaka/domain";

export const smithFrostsilverSword = {
  id: "smith-frostsilver-sword",
  kind: "production",
  name: "Create Frostsilver Short Sword",
  skillId: "smithing",
  durationMs: 20_000,
  experiencePerAction: 66,
  requiredFacility: ["forge"],
  requirements: [{ skillId: "smithing", level: 61 }],
  inputs: [{ itemId: "frostsilver-ingot", quantity: 2 }],
  outputs: [{ itemId: "frostsilver-sword", quantity: 1 }],
} satisfies ProductionActivityDefinition;
