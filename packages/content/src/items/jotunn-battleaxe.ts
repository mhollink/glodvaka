import type { ItemDefinition } from "@glodvaka/domain";

export const jotunnBattleaxe = {
  value: 15_000,
  id: "jotunn-battleaxe",
  category: "weapon",
  tier: 6,
  description:
    "An axe of giant proportions, its battered edge recalling battles beneath frozen skies.",
  name: "Jötunn’s Battleaxe",
  stackable: false,
  icon: { name: "jotunn-axe", color: "#A8D9EE" },
  equipment: {
    kind: "weapon",
    slot: "main-hand",
    hands: 1,
    attackType: "melee",
    attackIntervalMs: 3500,
    bonuses: { maxHit: 36, accuracy: 0.02 },
    requirements: [{ skillId: "attack", level: 60 }],
  },
} satisfies ItemDefinition;
