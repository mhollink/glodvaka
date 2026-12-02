import type { ProductionActivityDefinition } from "@glodvaka/domain";

export const craftReinforcedPineShield = {
  id: "craft-reinforced-pine-shield",
  kind: "production",
  name: "Craft Reinforced Pine Shield",
  skillId: "woodworking",
  durationMs: 40_000,
  experiencePerAction: 103,
  requiredFacility: ["workshop"],
  requirements: [{ skillId: "woodworking", level: 45 }],
  inputs: [
    { itemId: "pine-shield", quantity: 1 },
    { itemId: "steel-ingot", quantity: 2 },
  ],
  outputs: [{ itemId: "reinforced-pine-shield", quantity: 1 }],
} satisfies ProductionActivityDefinition;
