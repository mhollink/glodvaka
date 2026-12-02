import type { ProductionActivityDefinition } from "@glodvaka/domain";

export const smithFrostsilverPlateCuirass = {
  id: "smith-frostsilver-plate-cuirass",
  kind: "production",
  name: "Create Frostsilver Plate Cuirass",
  skillId: "smithing",
  durationMs: 50_000,
  experiencePerAction: 227,
  requiredFacility: ["forge"],
  requirements: [{ skillId: "smithing", level: 73 }],
  inputs: [{ itemId: "frostsilver-ingot", quantity: 6 }],
  outputs: [{ itemId: "frostsilver-plate-cuirass", quantity: 1 }],
} satisfies ProductionActivityDefinition;
