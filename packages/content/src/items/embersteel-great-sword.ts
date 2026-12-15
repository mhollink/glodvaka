import type { ItemDefinition } from "@glodvaka/domain";

export const embersteelGreatSword = {
  value: 29_280,
  id: "embersteel-great-sword",
  category: "weapon",
  tier: 7,
  description:
    "An imposing greatsword of ember-red embersteel, its long edge made to command space. Red glints linger along the edge like the last embers of a fire.",
  name: "Embersteel Great Sword",
  stackable: false,
  icon: { name: "great-sword", color: "#D85D39" },
  equipment: {
    kind: "weapon",
    slot: "main-hand",
    hands: 2,
    attackType: "melee",
    attackIntervalMs: 3_600,
    bonuses: { maxHit: 43, accuracy: 0.05 },
    requirements: [
      { skillId: "attack", level: 75 },
      { skillId: "strength", level: 75 },
    ],
  },
} satisfies ItemDefinition;
