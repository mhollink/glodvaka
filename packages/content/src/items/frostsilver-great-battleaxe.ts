import type { ItemDefinition } from "@glodvaka/domain";

export const frostsilverGreatBattleaxe = {
  id: "frostsilver-great-battleaxe",
  name: "Frostsilver Great Battleaxe",
  stackable: false,
  icon: { name: "great-battleaxe", color: "#A8D9EE" },
  equipment: {
    kind: "weapon",
    slot: "main-hand",
    hands: 2,
    attackType: "melee",
    attackIntervalMs: 4_500,
    bonuses: { maxHit: 56, accuracy: -0.04 },
    requirements: [
      { skillId: "attack", level: 60 },
      { skillId: "strength", level: 60 },
    ],
  },
} satisfies ItemDefinition;
