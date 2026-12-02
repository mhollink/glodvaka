import type { ProductionActivityDefinition } from "@glodvaka/domain";

export const makeBlackIronIngots = {
  id: "melt-black-iron-ingots",
  kind: "production",
  name: "Make Black Iron Ingots",
  skillId: "smithing",
  durationMs: 25_000,
  experiencePerAction: 61,
  requiredFacility: ["forge"],
  requirements: [{ skillId: "smithing", level: 50 }],
  inputs: [
    { itemId: "black-iron-ore", quantity: 1 },
    { itemId: "coal", quantity: 1 },
  ],
  outputs: [{ itemId: "black-iron-ingot", quantity: 1 }],
} satisfies ProductionActivityDefinition;
