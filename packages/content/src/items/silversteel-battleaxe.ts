import type { ItemDefinition } from "@glodvaka/domain";

export const silversteelBattleaxe = {
  value: 1_175,
  id: "silversteel-battleaxe",
  category: "weapon",
  tier: 4,
  description:
    "A broad-headed battleaxe of pale silversteel, made for decisive strikes rather than graceful ones. Silver-bright lines give the edge an almost ceremonial grace.",
  name: "Silversteel Battleaxe",
  stackable: false,
  icon: { name: "battleaxe", color: "#D3DCEB" },
  equipment: {
    kind: "weapon",
    slot: "main-hand",
    hands: 1,
    attackType: "melee",
    attackIntervalMs: 3_500,
    bonuses: { maxHit: 20, accuracy: 0.0 },
    requirements: [{ skillId: "attack", level: 40 }],
  },
} satisfies ItemDefinition;
