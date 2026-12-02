import type { ProductionActivityDefinition } from "@glodvaka/domain";

export const smithIronPlateCuirass = {
  id: "smith-iron-plate-cuirass",
  kind: "production",
  name: "Create Iron Plate Cuirass",
  skillId: "smithing",
  durationMs: 50_000,
  experiencePerAction: 68,
  requiredFacility: ["forge"],
  requirements: [{ skillId: "smithing", level: 28 }],
  inputs: [{ itemId: "iron-ingot", quantity: 6 }],
  outputs: [{ itemId: "iron-plate-cuirass", quantity: 1 }],
} satisfies ProductionActivityDefinition;
