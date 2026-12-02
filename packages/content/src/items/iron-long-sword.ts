import type { ItemDefinition } from "@glodvaka/domain";

export const ironLongSword = {
  id: "iron-long-sword",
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
