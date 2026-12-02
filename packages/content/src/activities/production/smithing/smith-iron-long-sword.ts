import type { ProductionActivityDefinition } from "@glodvaka/domain";

export const smithIronLongSword = {
  id: "smith-iron-long-sword",
  kind: "production",
  name: "Create Iron Long Sword",
  skillId: "smithing",
  durationMs: 25_000,
  experiencePerAction: 26,
  requiredFacility: ["forge"],
  requirements: [{ skillId: "smithing", level: 17 }],
  inputs: [{ itemId: "iron-ingot", quantity: 3 }],
  outputs: [{ itemId: "iron-long-sword", quantity: 1 }],
} satisfies ProductionActivityDefinition;
