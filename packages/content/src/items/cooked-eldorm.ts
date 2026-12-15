import type { ItemDefinition } from "@glodvaka/domain";

export const cookedEldorm = {
  value: 2_588,
  id: "cooked-eldorm",
  category: "food",
  tier: 7,
  description:
    "A rare Eldorm prepared over the fire, its flesh rich and aromatic.",
  name: "Eldorm",
  stackable: false,
  icon: {
    name: "fish",
    color: "#C69D76",
  },
  consumable: {
    kind: "food",
    heals: 30,
  },
} satisfies ItemDefinition;
