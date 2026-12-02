import type { ProductionActivityDefinition } from "@glodvaka/domain";

export const smithEmbersteelGauntlets = {
  id: "smith-embersteel-gauntlets",
  kind: "production",
  name: "Create Embersteel Gauntlets",
  skillId: "smithing",
  durationMs: 30_000,
  experiencePerAction: 173,
  requiredFacility: ["forge"],
  requirements: [{ skillId: "smithing", level: 82 }],
  inputs: [{ itemId: "embersteel-ingot", quantity: 2 }],
  outputs: [{ itemId: "embersteel-gauntlets", quantity: 1 }],
} satisfies ProductionActivityDefinition;
