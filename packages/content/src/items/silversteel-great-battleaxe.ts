import type { ItemDefinition } from "@glodvaka/domain";

export const silversteelGreatBattleaxe = {
  value: 1_880,
  id: "silversteel-great-battleaxe",
  category: "weapon",
  tier: 4,
  description:
    "A towering two-handed battleaxe of pale silversteel, impossible to mistake for a woodsman's tool. Silver-bright lines give the edge an almost ceremonial grace.",
  name: "Silversteel Great Battleaxe",
  stackable: false,
  icon: { name: "great-battleaxe", color: "#D3DCEB" },
  equipment: {
    kind: "weapon",
    slot: "main-hand",
    hands: 2,
    attackType: "melee",
    attackIntervalMs: 4_500,
    bonuses: { maxHit: 36, accuracy: -0.04 },
    requirements: [
      { skillId: "attack", level: 40 },
      { skillId: "strength", level: 40 },
    ],
  },
} satisfies ItemDefinition;
