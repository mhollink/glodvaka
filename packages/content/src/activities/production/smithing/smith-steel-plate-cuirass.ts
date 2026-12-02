import type { ProductionActivityDefinition } from "@glodvaka/domain";

export const smithSteelPlateCuirass = {
  id: "smith-steel-plate-cuirass",
  kind: "production",
  name: "Create Steel Plate Cuirass",
  skillId: "smithing",
  durationMs: 50_000,
  experiencePerAction: 102,
  requiredFacility: ["forge"],
  requirements: [{ skillId: "smithing", level: 43 }],
  inputs: [{ itemId: "steel-ingot", quantity: 6 }],
  outputs: [{ itemId: "steel-plate-cuirass", quantity: 1 }],
} satisfies ProductionActivityDefinition;
