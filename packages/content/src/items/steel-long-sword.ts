import type { ItemDefinition } from "@glodvaka/domain";

export const steelLongSword = {
  id: "steel-long-sword",
  name: "Steel Long Sword",
  stackable: false,
  icon: { name: "long-sword", color: "#8997A6" },
  equipment: {
    kind: "weapon",
    slot: "main-hand",
    hands: 1,
    attackType: "melee",
    attackIntervalMs: 3_000,
    bonuses: { maxHit: 9, accuracy: 0.075 },
    requirements: [{ skillId: "attack", level: 30 }],
  },
} satisfies ItemDefinition;
