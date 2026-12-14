import type { ItemDefinition } from "@glodvaka/domain";

export const ironGreatSword = {
  value: 144,
  id: "iron-great-sword",
  category: "weapon",
  tier: 2,
  description:
    "An imposing greatsword of dark forged iron, its long edge made to command space. Dark forge marks trace the length of the edge.",
  name: "Iron Great Sword",
  stackable: false,
  icon: { name: "great-sword", color: "#AAB8CA" },
  equipment: {
    kind: "weapon",
    slot: "main-hand",
    hands: 2,
    attackType: "melee",
    attackIntervalMs: 3_600,
    bonuses: { maxHit: 9, accuracy: 0.05 },
    requirements: [
      { skillId: "attack", level: 15 },
      { skillId: "strength", level: 15 },
    ],
  },
} satisfies ItemDefinition;
