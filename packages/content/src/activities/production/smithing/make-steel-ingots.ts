import type { ProductionActivityDefinition } from "@glodvaka/domain";

export const makeSteelIngots = {
  id: "melt-steel-ingots",
  kind: "production",
  name: "Make Steel Ingots",
  skillId: "smithing",
  durationMs: 20_000,
  experiencePerAction: 29,
  requiredFacility: ["forge"],
  requirements: [{ skillId: "smithing", level: 30 }],
  inputs: [
    { itemId: "iron-ingot", quantity: 1 },
    { itemId: "coal", quantity: 1 },
  ],
  outputs: [{ itemId: "steel-ingot", quantity: 1 }],
} satisfies ProductionActivityDefinition;
