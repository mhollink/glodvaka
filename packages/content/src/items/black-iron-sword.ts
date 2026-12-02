import type { ItemDefinition } from "@glodvaka/domain";

export const blackIronSword = {
  id: "black-iron-sword",
  name: "Black Iron Short Sword",
  stackable: false,
  icon: { name: "sword", color: "#4D515C" },
  equipment: {
    kind: "weapon",
    slot: "main-hand",
    hands: 1,
    attackType: "melee",
    attackIntervalMs: 2_500,
    bonuses: { maxHit: 11, accuracy: 0.1 },
    requirements: [{ skillId: "attack", level: 50 }],
  },
} satisfies ItemDefinition;
