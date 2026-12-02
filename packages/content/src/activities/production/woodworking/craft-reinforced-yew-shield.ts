import type { ProductionActivityDefinition } from "@glodvaka/domain";

export const craftReinforcedYewShield = {
  id: "craft-reinforced-yew-shield",
  kind: "production",
  name: "Craft Reinforced Yew Shield",
  skillId: "woodworking",
  durationMs: 40_000,
  experiencePerAction: 136,
  requiredFacility: ["workshop"],
  requirements: [{ skillId: "woodworking", level: 55 }],
  inputs: [
    { itemId: "yew-shield", quantity: 1 },
    { itemId: "black-iron-ingot", quantity: 2 },
  ],
  outputs: [{ itemId: "reinforced-yew-shield", quantity: 1 }],
} satisfies ProductionActivityDefinition;
