import type { ItemDefinition } from "@glodvaka/domain";

export const blackIronBattleaxe = {
  id: "black-iron-battleaxe",
  name: "Black Iron Battleaxe",
  stackable: false,
  icon: { name: "battleaxe", color: "#4D515C" },
  equipment: {
    kind: "weapon",
    slot: "main-hand",
    hands: 1,
    attackType: "melee",
    attackIntervalMs: 3_500,
    bonuses: { maxHit: 26, accuracy: 0.0 },
    requirements: [{ skillId: "attack", level: 50 }],
  },
} satisfies ItemDefinition;
