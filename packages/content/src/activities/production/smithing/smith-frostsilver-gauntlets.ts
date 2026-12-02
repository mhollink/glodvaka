import type { ProductionActivityDefinition } from "@glodvaka/domain";

export const smithFrostsilverGauntlets = {
  id: "smith-frostsilver-gauntlets",
  kind: "production",
  name: "Create Frostsilver Gauntlets",
  skillId: "smithing",
  durationMs: 30_000,
  experiencePerAction: 116,
  requiredFacility: ["forge"],
  requirements: [{ skillId: "smithing", level: 67 }],
  inputs: [{ itemId: "frostsilver-ingot", quantity: 2 }],
  outputs: [{ itemId: "frostsilver-gauntlets", quantity: 1 }],
} satisfies ProductionActivityDefinition;
