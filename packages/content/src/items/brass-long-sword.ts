import type { ItemDefinition } from "@glodvaka/domain";

export const brassLongSword = {
  value: 75,
  id: "brass-long-sword",
  category: "weapon",
  tier: 1,
  description:
    "A long sword of warm golden brass, balanced for an experienced and steady hand. Its golden surface shines brighter than its owner might wish.",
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
