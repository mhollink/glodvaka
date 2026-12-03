import type { ItemDefinition } from "@glodvaka/domain";

export const brassLongSword = {
  id: "brass-long-sword",
  name: "Brass Long Sword",
  stackable: false,
  icon: { name: "long-sword", color: "#D5AC70" },
  equipment: {
    kind: "weapon",
    slot: "main-hand",
    hands: 1,
    attackType: "melee",
    attackIntervalMs: 3_000,
    bonuses: { maxHit: 2, accuracy: 0.025 },
    requirements: [{ skillId: "attack", level: 1 }],
  },
} satisfies ItemDefinition;
