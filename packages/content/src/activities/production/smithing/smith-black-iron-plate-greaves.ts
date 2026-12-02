import type { ProductionActivityDefinition } from "@glodvaka/domain";

export const smithBlackIronPlateGreaves = {
  id: "smith-black-iron-plate-greaves",
  kind: "production",
  name: "Create Black Iron Plate Greaves",
  skillId: "smithing",
  durationMs: 45_000,
  experiencePerAction: 148,
  requiredFacility: ["forge"],
  requirements: [{ skillId: "smithing", level: 61 }],
  inputs: [{ itemId: "black-iron-ingot", quantity: 5 }],
  outputs: [{ itemId: "black-iron-plate-greaves", quantity: 1 }],
} satisfies ProductionActivityDefinition;
