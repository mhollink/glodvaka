import type { ProductionActivityDefinition } from "@glodvaka/domain";

export const smithBlackIronLongSword = {
  id: "smith-black-iron-long-sword",
  kind: "production",
  name: "Create Black Iron Long Sword",
  skillId: "smithing",
  durationMs: 25_000,
  experiencePerAction: 65,
  requiredFacility: ["forge"],
  requirements: [{ skillId: "smithing", level: 52 }],
  inputs: [{ itemId: "black-iron-ingot", quantity: 3 }],
  outputs: [{ itemId: "black-iron-long-sword", quantity: 1 }],
} satisfies ProductionActivityDefinition;
