import type { ProductionActivityDefinition } from "@glodvaka/domain";

export const smithFrostsilverPlateGreaves = {
  id: "smith-frostsilver-plate-greaves",
  kind: "production",
  name: "Create Frostsilver Plate Greaves",
  skillId: "smithing",
  durationMs: 45_000,
  experiencePerAction: 194,
  requiredFacility: ["forge"],
  requirements: [{ skillId: "smithing", level: 71 }],
  inputs: [{ itemId: "frostsilver-ingot", quantity: 5 }],
  outputs: [{ itemId: "frostsilver-plate-greaves", quantity: 1 }],
} satisfies ProductionActivityDefinition;
