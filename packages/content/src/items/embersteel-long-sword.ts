import type { ItemDefinition } from "@glodvaka/domain";

export const embersteelLongSword = {
  value: 18_300,
  id: "embersteel-long-sword",
  category: "weapon",
  tier: 7,
  description:
    "A long sword of ember-red embersteel, balanced for an experienced and steady hand. Red glints linger along the edge like the last embers of a fire.",
  name: "Embersteel Long Sword",
  stackable: false,
  icon: { name: "long-sword", color: "#D85D39" },
  equipment: {
    kind: "weapon",
    slot: "main-hand",
    hands: 1,
    attackType: "melee",
    attackIntervalMs: 3_000,
    bonuses: { maxHit: 27, accuracy: 0.075 },
    requirements: [{ skillId: "attack", level: 75 }],
  },
} satisfies ItemDefinition;
