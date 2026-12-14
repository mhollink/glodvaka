import type { ItemDefinition } from "@glodvaka/domain";

export const birchShield = {
  value: 25,
  id: "birch-shield",
  category: "shield",
  tier: 1,
  description: "A pale birch shield that looks at home among northern trees.",
  name: "Birch Shield",
  stackable: false,
  icon: { name: "shield", color: "#D9CDB5" },
  equipment: {
    kind: "wearable",
    slot: "off-hand",
    bonuses: {
      defense: { melee: 4, ranged: 6, magic: 0 },
    },
  },
} satisfies ItemDefinition;
