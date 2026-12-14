import type { ItemDefinition } from "@glodvaka/domain";

export const brassGreatBattleaxe = {
  value: 120,
  id: "brass-great-battleaxe",
  category: "weapon",
  tier: 1,
  description:
    "A towering two-handed battleaxe of warm golden brass, impossible to mistake for a woodsman's tool. Its golden surface shines brighter than its owner might wish.",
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
