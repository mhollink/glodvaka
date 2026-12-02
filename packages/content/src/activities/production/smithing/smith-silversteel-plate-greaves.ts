import type { ProductionActivityDefinition } from "@glodvaka/domain";

export const smithSilversteelPlateGreaves = {
  id: "smith-silversteel-plate-greaves",
  kind: "production",
  name: "Create Silversteel Plate Greaves",
  skillId: "smithing",
  durationMs: 45_000,
  experiencePerAction: 114,
  requiredFacility: ["forge"],
  requirements: [{ skillId: "smithing", level: 51 }],
  inputs: [{ itemId: "silversteel-ingot", quantity: 5 }],
  outputs: [{ itemId: "silversteel-plate-greaves", quantity: 1 }],
} satisfies ProductionActivityDefinition;
