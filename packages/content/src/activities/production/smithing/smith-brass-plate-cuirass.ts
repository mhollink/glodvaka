import type { ProductionActivityDefinition } from "@glodvaka/domain";

export const smithBrassPlateCuirass = {
  id: "smith-brass-plate-cuirass",
  kind: "production",
  name: "Create Brass Plate Cuirass",
  skillId: "smithing",
  durationMs: 50_000,
  experiencePerAction: 47,
  requiredFacility: ["forge"],
  requirements: [{ skillId: "smithing", level: 14 }],
  inputs: [{ itemId: "brass-ingot", quantity: 6 }],
  outputs: [{ itemId: "brass-plate-cuirass", quantity: 1 }],
} satisfies ProductionActivityDefinition;
