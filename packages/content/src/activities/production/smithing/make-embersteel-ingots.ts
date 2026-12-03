import type { ProductionActivityDefinition } from "@glodvaka/domain";

export const makeEmbersteelIngots = {
  id: "melt-embersteel-ingots",
  kind: "production",
  name: "Make Embersteel Ingots",
  skillId: "smithing",
  durationMs: 30_000,
  experiencePerAction: 144,
  requiredFacility: ["forge"],
  requirements: [{ skillId: "smithing", level: 75 }],
  inputs: [
    { itemId: "embersteel-ore", quantity: 1 },
    { itemId: "coal", quantity: 3 },
  ],
  outputs: [{ itemId: "embersteel-ingot", quantity: 1 }],
} satisfies ProductionActivityDefinition;
