import type { ProductionActivityDefinition } from "@glodvaka/domain";

export const smithEmbersteelMailLeggings = {
  id: "smith-embersteel-mail-leggings",
  kind: "production",
  name: "Create Embersteel Mail Leggings",
  skillId: "smithing",
  durationMs: 30_000,
  experiencePerAction: 169,
  requiredFacility: ["forge"],
  requirements: [{ skillId: "smithing", level: 81 }],
  inputs: [{ itemId: "embersteel-ingot", quantity: 3 }],
  outputs: [{ itemId: "embersteel-mail-leggings", quantity: 1 }],
} satisfies ProductionActivityDefinition;
