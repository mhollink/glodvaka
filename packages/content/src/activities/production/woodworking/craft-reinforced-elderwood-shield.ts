import type { ProductionActivityDefinition } from "@glodvaka/domain";

export const craftReinforcedElderwoodShield = {
  id: "craft-reinforced-elderwood-shield",
  kind: "production",
  name: "Craft Reinforced Elderwood Shield",
  skillId: "woodworking",
  durationMs: 40_000,
  experiencePerAction: 271,
  requiredFacility: ["workshop"],
  requirements: [{ skillId: "woodworking", level: 80 }],
  inputs: [
    { itemId: "elderwood-shield", quantity: 1 },
    { itemId: "embersteel-ingot", quantity: 2 },
  ],
  outputs: [{ itemId: "reinforced-elderwood-shield", quantity: 1 }],
} satisfies ProductionActivityDefinition;
