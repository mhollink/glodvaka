import type { ItemDefinition } from "@glodvaka/domain";

export const leatherBoots = {
  id: "leather-boots",
  name: "Leather Boots",
  stackable: false,
  icon: { name: "boots", color: "#BC8B61" },
  equipment: {
    kind: "wearable",
    slot: "boots",
    bonuses: {
      defense: {
        melee: 1,
        ranged: 2,
        magic: 1,
      },
    },
  },
} satisfies ItemDefinition;
