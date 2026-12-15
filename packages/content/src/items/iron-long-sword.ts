import type { ItemDefinition } from "@glodvaka/domain";

export const ironLongSword = {
  value: 200,
  id: "iron-long-sword",
  category: "weapon",
  tier: 2,
  description:
    "A long sword of dark forged iron, balanced for an experienced and steady hand. Dark forge marks trace the length of the edge.",
  name: "Iron Long Sword",
  stackable: false,
  icon: { name: "long-sword", color: "#AAB8CA" },
  equipment: {
    kind: "weapon",
    slot: "main-hand",
    hands: 1,
    attackType: "melee",
    attackIntervalMs: 3_000,
    bonuses: { maxHit: 5, accuracy: 0.075 },
    requirements: [{ skillId: "attack", level: 15 }],
  },
} satisfies ItemDefinition;
