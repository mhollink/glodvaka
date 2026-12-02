import type { ProductionActivityDefinition } from "@glodvaka/domain";

export const smithBlackIronPlateCuirass = {
  id: "smith-black-iron-plate-cuirass",
  kind: "production",
  name: "Create Black Iron Plate Cuirass",
  skillId: "smithing",
  durationMs: 50_000,
  experiencePerAction: 174,
  requiredFacility: ["forge"],
  requirements: [{ skillId: "smithing", level: 63 }],
  inputs: [{ itemId: "black-iron-ingot", quantity: 6 }],
  outputs: [{ itemId: "black-iron-plate-cuirass", quantity: 1 }],
} satisfies ProductionActivityDefinition;
