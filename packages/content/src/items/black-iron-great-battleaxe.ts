import type { ItemDefinition } from "@glodvaka/domain";

export const blackIronGreatBattleaxe = {
  id: "black-iron-great-battleaxe",
  name: "Black Iron Great Battleaxe",
  stackable: false,
  icon: { name: "great-battleaxe", color: "#4D515C" },
  equipment: {
    kind: "weapon",
    slot: "main-hand",
    hands: 2,
    attackType: "melee",
    attackIntervalMs: 4_500,
    bonuses: { maxHit: 46, accuracy: -0.04 },
    requirements: [
      { skillId: "attack", level: 50 },
      { skillId: "strength", level: 50 },
    ],
  },
} satisfies ItemDefinition;
