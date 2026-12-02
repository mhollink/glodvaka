import type { ProductionActivityDefinition } from "@glodvaka/domain";

export const smithEmbersteelLongSword = {
  id: "smith-embersteel-long-sword",
  kind: "production",
  name: "Create Embersteel Long Sword",
  skillId: "smithing",
  durationMs: 25_000,
  experiencePerAction: 126,
  requiredFacility: ["forge"],
  requirements: [{ skillId: "smithing", level: 77 }],
  inputs: [{ itemId: "embersteel-ingot", quantity: 3 }],
  outputs: [{ itemId: "embersteel-long-sword", quantity: 1 }],
} satisfies ProductionActivityDefinition;
