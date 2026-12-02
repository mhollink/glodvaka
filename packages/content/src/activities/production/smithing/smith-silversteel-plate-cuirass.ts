import type { ProductionActivityDefinition } from "@glodvaka/domain";

export const smithSilversteelPlateCuirass = {
  id: "smith-silversteel-plate-cuirass",
  kind: "production",
  name: "Create Silversteel Plate Cuirass",
  skillId: "smithing",
  durationMs: 50_000,
  experiencePerAction: 133,
  requiredFacility: ["forge"],
  requirements: [{ skillId: "smithing", level: 53 }],
  inputs: [{ itemId: "silversteel-ingot", quantity: 6 }],
  outputs: [{ itemId: "silversteel-plate-cuirass", quantity: 1 }],
} satisfies ProductionActivityDefinition;
