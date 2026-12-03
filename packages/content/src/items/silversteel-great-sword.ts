import type { ItemDefinition } from "@glodvaka/domain";

export const silversteelGreatSword = {
  id: "silversteel-great-sword",
  name: "Silversteel Great Sword",
  stackable: false,
  icon: { name: "great-sword", color: "#D3DCEB" },
  equipment: {
    kind: "weapon",
    slot: "main-hand",
    hands: 2,
    attackType: "melee",
    attackIntervalMs: 3_600,
    bonuses: { maxHit: 22, accuracy: 0.05 },
    requirements: [
      { skillId: "attack", level: 40 },
      { skillId: "strength", level: 40 },
    ],
  },
} satisfies ItemDefinition;
