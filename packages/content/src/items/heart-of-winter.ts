import type { ItemDefinition } from "@glodvaka/domain";

export const heartOfWinter = {
  id: "heart-of-winter",
  name: "Heart of Winter",
  stackable: false,
  icon: { name: "amulet", color: "#A8D9EE" },
  equipment: {
    kind: "wearable",
    slot: "neck",
    bonuses: { defense: { melee: 12, ranged: 12, magic: 42 } },
    requirements: [{ skillId: "defense", level: 80 }],
  },
} satisfies ItemDefinition;
