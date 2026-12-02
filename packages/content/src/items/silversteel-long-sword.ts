import type { ItemDefinition } from "@glodvaka/domain";

export const silversteelLongSword = {
  id: "silversteel-long-sword",
  name: "Silversteel Long Sword",
  stackable: false,
  icon: { name: "long-sword", color: "#D3DCEB" },
  equipment: {
    kind: "weapon",
    slot: "main-hand",
    hands: 1,
    attackType: "melee",
    attackIntervalMs: 3_000,
    bonuses: { maxHit: 13, accuracy: 0.075 },
    requirements: [{ skillId: "attack", level: 40 }],
  },
} satisfies ItemDefinition;
