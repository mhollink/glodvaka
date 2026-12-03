import type { ItemDefinition } from "@glodvaka/domain";

export const blackIronGreatSword = {
  id: "black-iron-great-sword",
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
