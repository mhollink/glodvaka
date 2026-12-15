import type { ItemDefinition } from "@glodvaka/domain";

export const steelSword = {
  value: 285,
  id: "steel-sword",
  category: "weapon",
  tier: 3,
  description:
    "A reliable sword of well-tempered steel, made for the hand rather than the display rack. A crisp ring follows each movement of the polished edge.",
  name: "Steel Short Sword",
  stackable: false,
  icon: { name: "sword", color: "#8997A6" },
  equipment: {
    kind: "weapon",
    slot: "main-hand",
    hands: 1,
    attackType: "melee",
    attackIntervalMs: 2_500,
    bonuses: { maxHit: 5, accuracy: 0.1 },
    requirements: [{ skillId: "attack", level: 30 }],
  },
} satisfies ItemDefinition;
