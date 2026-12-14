import type { ItemDefinition } from "@glodvaka/domain";

export const brassSword = {
  value: 45,
  id: "brass-sword",
  category: "weapon",
  tier: 1,
  description:
    "A reliable sword of warm golden brass, made for the hand rather than the display rack. Its golden surface shines brighter than its owner might wish.",
  name: "Brass Short Sword",
  stackable: false,
  icon: { name: "sword", color: "#D5AC70" },
  equipment: {
    kind: "weapon",
    slot: "main-hand",
    hands: 1,
    attackType: "melee",
    attackIntervalMs: 2_500,
    bonuses: { maxHit: 1, accuracy: 0.05 },
    requirements: [{ skillId: "attack", level: 1 }],
  },
} satisfies ItemDefinition;
