import type { ProductionActivityDefinition } from "@glodvaka/domain";

export const craftReinforcedBirchShield = {
  id: "craft-reinforced-birch-shield",
  kind: "production",
  name: "Craft Reinforced Birch Shield",
  skillId: "woodworking",
  durationMs: 40_000,
  experiencePerAction: 39,
  requiredFacility: ["workshop"],
  requirements: [{ skillId: "woodworking", level: 10 }],
  inputs: [
    { itemId: "birch-shield", quantity: 1 },
    { itemId: "brass-ingot", quantity: 2 },
  ],
  outputs: [{ itemId: "reinforced-birch-shield", quantity: 1 }],
} satisfies ProductionActivityDefinition;
