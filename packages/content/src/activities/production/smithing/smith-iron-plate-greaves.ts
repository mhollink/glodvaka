import type { ProductionActivityDefinition } from "@glodvaka/domain";

export const smithIronPlateGreaves = {
  id: "smith-iron-plate-greaves",
  kind: "production",
  name: "Create Iron Plate Greaves",
  skillId: "smithing",
  durationMs: 45_000,
  experiencePerAction: 58,
  requiredFacility: ["forge"],
  requirements: [{ skillId: "smithing", level: 26 }],
  inputs: [{ itemId: "iron-ingot", quantity: 5 }],
  outputs: [{ itemId: "iron-plate-greaves", quantity: 1 }],
} satisfies ProductionActivityDefinition;
