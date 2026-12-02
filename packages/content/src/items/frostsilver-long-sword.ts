import type { ItemDefinition } from "@glodvaka/domain";

export const frostsilverLongSword = {
  id: "frostsilver-long-sword",
  name: "Frostsilver Long Sword",
  stackable: false,
  icon: { name: "long-sword", color: "#A8D9EE" },
  equipment: {
    kind: "weapon",
    slot: "main-hand",
    hands: 1,
    attackType: "melee",
    attackIntervalMs: 3_000,
    bonuses: { maxHit: 21, accuracy: 0.075 },
    requirements: [{ skillId: "attack", level: 60 }],
  },
} satisfies ItemDefinition;
