import type { ProductionActivityDefinition } from "@glodvaka/domain";

export const smithIronSword = {
  id: "smith-iron-sword",
  kind: "production",
  name: "Create Iron Short Sword",
  skillId: "smithing",
  durationMs: 20_000,
  experiencePerAction: 20,
  requiredFacility: ["forge"],
  requirements: [{ skillId: "smithing", level: 16 }],
  inputs: [{ itemId: "iron-ingot", quantity: 2 }],
  outputs: [{ itemId: "iron-sword", quantity: 1 }],
} satisfies ProductionActivityDefinition;
