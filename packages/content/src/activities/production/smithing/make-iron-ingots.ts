import type { ProductionActivityDefinition } from "@glodvaka/domain";

export const makeIronIngots = {
  id: "melt-iron-ingots",
  kind: "production",
  name: "Make Iron Ingots",
  skillId: "smithing",
  durationMs: 20_000,
  experiencePerAction: 19,
  requiredFacility: ["forge"],
  requirements: [{ skillId: "smithing", level: 15 }],
  inputs: [{ itemId: "iron-ore", quantity: 1 }],
  outputs: [{ itemId: "iron-ingot", quantity: 1 }],
} satisfies ProductionActivityDefinition;
