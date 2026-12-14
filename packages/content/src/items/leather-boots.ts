import type { ItemDefinition } from "@glodvaka/domain";

export const leatherBoots = {
  value: 45,
  id: "leather-boots",
  category: "armour",
  tier: 1,
  description:
    "Worn but dependable boots, softened by roads that never quite end.",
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
