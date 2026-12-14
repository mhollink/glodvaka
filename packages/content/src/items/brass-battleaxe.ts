import type { ItemDefinition } from "@glodvaka/domain";

export const brassBattleaxe = {
  value: 75,
  id: "brass-battleaxe",
  category: "weapon",
  tier: 1,
  description:
    "A broad-headed battleaxe of warm golden brass, made for decisive strikes rather than graceful ones. Its golden surface shines brighter than its owner might wish.",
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
