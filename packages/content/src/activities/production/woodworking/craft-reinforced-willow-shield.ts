import type { ProductionActivityDefinition } from "@glodvaka/domain";

export const craftReinforcedWillowShield = {
  id: "craft-reinforced-willow-shield",
  kind: "production",
  name: "Craft Reinforced Willow Shield",
  skillId: "woodworking",
  durationMs: 40_000,
  experiencePerAction: 78,
  requiredFacility: ["workshop"],
  requirements: [{ skillId: "woodworking", level: 35 }],
  inputs: [
    { itemId: "willow-shield", quantity: 1 },
    { itemId: "iron-ingot", quantity: 2 },
  ],
  outputs: [{ itemId: "reinforced-willow-shield", quantity: 1 }],
} satisfies ProductionActivityDefinition;
