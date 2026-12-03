import type { ItemDefinition } from "@glodvaka/domain";

export const embersteelGreatBattleaxe = {
  id: "embersteel-great-battleaxe",
  name: "Embersteel Great Battleaxe",
  stackable: false,
  icon: { name: "great-battleaxe", color: "#D85D39" },
  equipment: {
    kind: "weapon",
    slot: "main-hand",
    hands: 2,
    attackType: "melee",
    attackIntervalMs: 4_500,
    bonuses: { maxHit: 68, accuracy: -0.04 },
    requirements: [
      { skillId: "attack", level: 75 },
      { skillId: "strength", level: 75 },
    ],
  },
} satisfies ItemDefinition;
