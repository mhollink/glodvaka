import type { ItemDefinition } from "@glodvaka/domain";

export const embersteelSword = {
  value: 10_980,
  id: "embersteel-sword",
  category: "weapon",
  tier: 7,
  description:
    "A reliable sword of ember-red embersteel, made for the hand rather than the display rack. Red glints linger along the edge like the last embers of a fire.",
  name: "Embersteel Short Sword",
  stackable: false,
  icon: { name: "sword", color: "#D85D39" },
  equipment: {
    kind: "weapon",
    slot: "main-hand",
    hands: 1,
    attackType: "melee",
    attackIntervalMs: 2_500,
    bonuses: { maxHit: 18, accuracy: 0.1 },
    requirements: [{ skillId: "attack", level: 75 }],
  },
} satisfies ItemDefinition;
