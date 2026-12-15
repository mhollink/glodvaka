import type { ItemDefinition } from "@glodvaka/domain";

export const blackIronGreatSword = {
  value: 4_680,
  id: "black-iron-great-sword",
  category: "weapon",
  tier: 5,
  description:
    "An imposing greatsword of smoke-dark black iron, its long edge made to command space. Its dark edge seems to swallow the last light of day.",
  name: "Black Iron Great Sword",
  stackable: false,
  icon: { name: "great-sword", color: "#4D515C" },
  equipment: {
    kind: "weapon",
    slot: "main-hand",
    hands: 2,
    attackType: "melee",
    attackIntervalMs: 3_600,
    bonuses: { maxHit: 29, accuracy: 0.05 },
    requirements: [
      { skillId: "attack", level: 50 },
      { skillId: "strength", level: 50 },
    ],
  },
} satisfies ItemDefinition;
