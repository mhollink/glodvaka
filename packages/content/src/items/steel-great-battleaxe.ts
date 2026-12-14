import type { ItemDefinition } from "@glodvaka/domain";

export const steelGreatBattleaxe = {
  value: 320,
  id: "steel-great-battleaxe",
  category: "weapon",
  tier: 3,
  description:
    "A towering two-handed battleaxe of well-tempered steel, impossible to mistake for a woodsman's tool. A crisp ring follows each movement of the polished edge.",
  name: "Steel Great Battleaxe",
  stackable: false,
  icon: { name: "great-battleaxe", color: "#8997A6" },
  equipment: {
    kind: "weapon",
    slot: "main-hand",
    hands: 2,
    attackType: "melee",
    attackIntervalMs: 4_500,
    bonuses: { maxHit: 25, accuracy: -0.04 },
    requirements: [
      { skillId: "attack", level: 30 },
      { skillId: "strength", level: 30 },
    ],
  },
} satisfies ItemDefinition;
