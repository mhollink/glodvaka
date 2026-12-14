import type { ItemDefinition } from "@glodvaka/domain";

export const brassGreatSword = {
  value: 120,
  id: "brass-great-sword",
  category: "weapon",
  tier: 1,
  description:
    "An imposing greatsword of warm golden brass, its long edge made to command space. Its golden surface shines brighter than its owner might wish.",
  name: "Brass Great Sword",
  stackable: false,
  icon: { name: "great-sword", color: "#D5AC70" },
  equipment: {
    kind: "weapon",
    slot: "main-hand",
    hands: 2,
    attackType: "melee",
    attackIntervalMs: 3_600,
    bonuses: { maxHit: 4, accuracy: 0.0 },
    requirements: [
      { skillId: "attack", level: 1 },
      { skillId: "strength", level: 1 },
    ],
  },
} satisfies ItemDefinition;
