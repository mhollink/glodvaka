import type { ItemDefinition } from "@glodvaka/domain";

export const embersteelBattleaxe = {
  value: 18_300,
  id: "embersteel-battleaxe",
  category: "weapon",
  tier: 7,
  description:
    "A broad-headed battleaxe of ember-red embersteel, made for decisive strikes rather than graceful ones. Red glints linger along the edge like the last embers of a fire.",
  name: "Embersteel Battleaxe",
  stackable: false,
  icon: { name: "battleaxe", color: "#D85D39" },
  equipment: {
    kind: "weapon",
    slot: "main-hand",
    hands: 1,
    attackType: "melee",
    attackIntervalMs: 3_500,
    bonuses: { maxHit: 39, accuracy: 0.0 },
    requirements: [{ skillId: "attack", level: 75 }],
  },
} satisfies ItemDefinition;
