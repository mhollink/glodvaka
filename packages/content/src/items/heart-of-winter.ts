import type { ItemDefinition } from "@glodvaka/domain";

export const heartOfWinter = {
  id: "heart-of-winter",
  name: "Heart of Winter",
  stackable: false,
  icon: { name: "wintersheart", color: "#A8D9EE" },
  equipment: {
    kind: "wearable",
    slot: "neck",
    bonuses: { defense: { melee: 12, ranged: 12, magic: 42 } },
    requirements: [{ skillId: "constitution", level: 75 }],
  },
} satisfies ItemDefinition;
