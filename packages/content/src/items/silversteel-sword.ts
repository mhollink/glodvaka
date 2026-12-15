import type { ItemDefinition } from "@glodvaka/domain";

export const silversteelSword = {
  value: 705,
  id: "silversteel-sword",
  category: "weapon",
  tier: 4,
  description:
    "A reliable sword of pale silversteel, made for the hand rather than the display rack. Silver-bright lines give the edge an almost ceremonial grace.",
  name: "Silversteel Short Sword",
  stackable: false,
  icon: { name: "sword", color: "#D3DCEB" },
  equipment: {
    kind: "weapon",
    slot: "main-hand",
    hands: 1,
    attackType: "melee",
    attackIntervalMs: 2_500,
    bonuses: { maxHit: 8, accuracy: 0.1 },
    requirements: [{ skillId: "attack", level: 40 }],
  },
} satisfies ItemDefinition;
