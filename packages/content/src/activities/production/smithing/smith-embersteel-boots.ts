import type { ProductionActivityDefinition } from "@glodvaka/domain";

export const smithEmbersteelBoots = {
  id: "smith-embersteel-boots",
  kind: "production",
  name: "Create Embersteel Boots",
  skillId: "smithing",
  durationMs: 30_000,
  experiencePerAction: 173,
  requiredFacility: ["forge"],
  requirements: [{ skillId: "smithing", level: 82 }],
  inputs: [{ itemId: "embersteel-ingot", quantity: 3 }],
  outputs: [{ itemId: "embersteel-boots", quantity: 1 }],
} satisfies ProductionActivityDefinition;
