import type { ProductionActivityDefinition } from "@glodvaka/domain";

export const smithEmbersteelPlateGreaves = {
  id: "smith-embersteel-plate-greaves",
  kind: "production",
  name: "Create Embersteel Plate Greaves",
  skillId: "smithing",
  durationMs: 45_000,
  experiencePerAction: 289,
  requiredFacility: ["forge"],
  requirements: [{ skillId: "smithing", level: 86 }],
  inputs: [{ itemId: "embersteel-ingot", quantity: 5 }],
  outputs: [{ itemId: "embersteel-plate-greaves", quantity: 1 }],
} satisfies ProductionActivityDefinition;
