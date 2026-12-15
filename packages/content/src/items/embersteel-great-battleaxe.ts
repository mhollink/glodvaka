import type { ItemDefinition } from "@glodvaka/domain";

export const embersteelGreatBattleaxe = {
  value: 29_280,
  id: "embersteel-great-battleaxe",
  category: "weapon",
  tier: 7,
  description:
    "A towering two-handed battleaxe of ember-red embersteel, impossible to mistake for a woodsman's tool. Red glints linger along the edge like the last embers of a fire.",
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
