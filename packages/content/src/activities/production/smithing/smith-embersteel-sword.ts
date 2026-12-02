import type { ProductionActivityDefinition } from "@glodvaka/domain";

export const smithEmbersteelSword = {
  id: "smith-embersteel-sword",
  kind: "production",
  name: "Create Embersteel Short Sword",
  skillId: "smithing",
  durationMs: 20_000,
  experiencePerAction: 98,
  requiredFacility: ["forge"],
  requirements: [{ skillId: "smithing", level: 76 }],
  inputs: [{ itemId: "embersteel-ingot", quantity: 2 }],
  outputs: [{ itemId: "embersteel-sword", quantity: 1 }],
} satisfies ProductionActivityDefinition;
