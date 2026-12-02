import type { ProductionActivityDefinition } from "@glodvaka/domain";

export const craftReinforcedIronwoodShield = {
  id: "craft-reinforced-ironwood-shield",
  kind: "production",
  name: "Craft Reinforced Ironwood Shield",
  skillId: "woodworking",
  durationMs: 40_000,
  experiencePerAction: 179,
  requiredFacility: ["workshop"],
  requirements: [{ skillId: "woodworking", level: 65 }],
  inputs: [
    { itemId: "ironwood-shield", quantity: 1 },
    { itemId: "frostsilver-ingot", quantity: 2 },
  ],
  outputs: [{ itemId: "reinforced-ironwood-shield", quantity: 1 }],
} satisfies ProductionActivityDefinition;
