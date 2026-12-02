import type { ProductionActivityDefinition } from "@glodvaka/domain";

export const makeFrostsilverIngots = {
  id: "melt-frostsilver-ingots",
  kind: "production",
  name: "Make Frostsilver Ingots",
  skillId: "smithing",
  durationMs: 30_000,
  experiencePerAction: 96,
  requiredFacility: ["forge"],
  requirements: [{ skillId: "smithing", level: 60 }],
  inputs: [
    { itemId: "frostsilver-ore", quantity: 1 },
    { itemId: "silver-ore", quantity: 1 },
  ],
  outputs: [{ itemId: "frostsilver-ingot", quantity: 1 }],
} satisfies ProductionActivityDefinition;
