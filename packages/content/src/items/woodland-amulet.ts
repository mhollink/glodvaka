import type { ItemDefinition } from "@glodvaka/domain";

export const woodlandAmulet = {
  value: 10_000,
  id: "woodland-amulet",
  category: "jewellery",
  tier: 6,
  description:
    "A charm of leaves and old wood, carrying the hush of deep forest paths.",
  name: "Woodland Amulet",
  stackable: false,
  icon: { name: "amulet", color: "#91AD70" },
  equipment: {
    kind: "wearable",
    slot: "neck",
    bonuses: { defense: { melee: 8, ranged: 12, magic: 16 } },
    requirements: [{ skillId: "constitution", level: 60 }],
  },
} satisfies ItemDefinition;
