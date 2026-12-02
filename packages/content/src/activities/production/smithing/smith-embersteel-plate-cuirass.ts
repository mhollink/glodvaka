import type { ProductionActivityDefinition } from "@glodvaka/domain";

export const smithEmbersteelPlateCuirass = {
  id: "smith-embersteel-plate-cuirass",
  kind: "production",
  name: "Create Embersteel Plate Cuirass",
  skillId: "smithing",
  durationMs: 50_000,
  experiencePerAction: 338,
  requiredFacility: ["forge"],
  requirements: [{ skillId: "smithing", level: 88 }],
  inputs: [{ itemId: "embersteel-ingot", quantity: 6 }],
  outputs: [{ itemId: "embersteel-plate-cuirass", quantity: 1 }],
} satisfies ProductionActivityDefinition;
