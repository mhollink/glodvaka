import type { ItemDefinition } from "@glodvaka/domain";

export const brassBattleaxe = {
  id: "brass-battleaxe",
  name: "Brass Battleaxe",
  stackable: false,
  icon: { name: "battleaxe", color: "#D5AC70" },
  equipment: {
    kind: "weapon",
    slot: "main-hand",
    hands: 1,
    attackType: "melee",
    attackIntervalMs: 3_500,
    bonuses: { maxHit: 4, accuracy: -0.05 },
    requirements: [{ skillId: "attack", level: 1 }],
  },
} satisfies ItemDefinition;
