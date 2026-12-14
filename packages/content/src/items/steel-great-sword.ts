import type { ItemDefinition } from "@glodvaka/domain";

export const steelGreatSword = {
  value: 320,
  id: "steel-great-sword",
  category: "weapon",
  tier: 3,
  description:
    "An imposing greatsword of well-tempered steel, its long edge made to command space. A crisp ring follows each movement of the polished edge.",
  name: "Steel Great Sword",
  stackable: false,
  icon: { name: "great-sword", color: "#8997A6" },
  equipment: {
    kind: "weapon",
    slot: "main-hand",
    hands: 2,
    attackType: "melee",
    attackIntervalMs: 3_600,
    bonuses: { maxHit: 15, accuracy: 0.05 },
    requirements: [
      { skillId: "attack", level: 30 },
      { skillId: "strength", level: 30 },
    ],
  },
} satisfies ItemDefinition;
