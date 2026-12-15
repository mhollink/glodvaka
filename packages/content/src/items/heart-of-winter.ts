import type { ItemDefinition } from "@glodvaka/domain";

export const heartOfWinter = {
  value: 25_000,
  id: "heart-of-winter",
  category: "jewellery",
  tier: 7,
  description:
    "An icy relic that seems to carry the silence of the far northern wastes.",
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
