import type { ProductionActivityDefinition } from "@glodvaka/domain";

export const smithBrassPlateGreaves = {
  id: "smith-brass-plate-greaves",
  kind: "production",
  name: "Create Brass Plate Greaves",
  skillId: "smithing",
  durationMs: 45_000,
  experiencePerAction: 40,
  requiredFacility: ["forge"],
  requirements: [{ skillId: "smithing", level: 12 }],
  inputs: [{ itemId: "brass-ingot", quantity: 5 }],
  outputs: [{ itemId: "brass-plate-greaves", quantity: 1 }],
} satisfies ProductionActivityDefinition;
