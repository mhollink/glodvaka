import type { ProductionActivityDefinition } from "@glodvaka/domain";

export const craftReinforcedOakShield = {
  id: "craft-reinforced-oak-shield",
  kind: "production",
  name: "Craft Reinforced Oak Shield",
  skillId: "woodworking",
  durationMs: 40_000,
  experiencePerAction: 52,
  requiredFacility: ["workshop"],
  requirements: [{ skillId: "woodworking", level: 20 }],
  inputs: [
    { itemId: "oak-shield", quantity: 1 },
    { itemId: "brass-ingot", quantity: 2 },
  ],
  outputs: [{ itemId: "reinforced-oak-shield", quantity: 1 }],
} satisfies ProductionActivityDefinition;
