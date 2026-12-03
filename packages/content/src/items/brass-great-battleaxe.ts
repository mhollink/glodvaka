import type { ItemDefinition } from "@glodvaka/domain";

export const brassGreatBattleaxe = {
  id: "brass-great-battleaxe",
  name: "Brass Great Battleaxe",
  stackable: false,
  icon: { name: "great-battleaxe", color: "#D5AC70" },
  equipment: {
    kind: "weapon",
    slot: "main-hand",
    hands: 2,
    attackType: "melee",
    attackIntervalMs: 4_500,
    bonuses: { maxHit: 7, accuracy: -0.09 },
    requirements: [
      { skillId: "attack", level: 1 },
      { skillId: "strength", level: 1 },
    ],
  },
} satisfies ItemDefinition;
