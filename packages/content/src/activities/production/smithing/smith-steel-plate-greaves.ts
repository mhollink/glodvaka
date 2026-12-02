import type { ProductionActivityDefinition } from "@glodvaka/domain";

export const smithSteelPlateGreaves = {
  id: "smith-steel-plate-greaves",
  kind: "production",
  name: "Create Steel Plate Greaves",
  skillId: "smithing",
  durationMs: 45_000,
  experiencePerAction: 87,
  requiredFacility: ["forge"],
  requirements: [{ skillId: "smithing", level: 41 }],
  inputs: [{ itemId: "steel-ingot", quantity: 5 }],
  outputs: [{ itemId: "steel-plate-greaves", quantity: 1 }],
} satisfies ProductionActivityDefinition;
