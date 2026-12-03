import type { ItemDefinition } from "@glodvaka/domain";

export const ironGreatBattleaxe = {
  id: "iron-great-battleaxe",
  name: "Iron Great Battleaxe",
  stackable: false,
  icon: { name: "great-battleaxe", color: "#AAB8CA" },
  equipment: {
    kind: "weapon",
    slot: "main-hand",
    hands: 2,
    attackType: "melee",
    attackIntervalMs: 4_500,
    bonuses: { maxHit: 16, accuracy: -0.04 },
    requirements: [
      { skillId: "attack", level: 15 },
      { skillId: "strength", level: 15 },
    ],
  },
} satisfies ItemDefinition;
