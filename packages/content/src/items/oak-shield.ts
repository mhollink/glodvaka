import type { ItemDefinition } from "@glodvaka/domain";

export const oakShield = {
  value: 65,
  id: "oak-shield",
  category: "shield",
  tier: 2,
  description: "A broad oak shield with deep grain and reassuring weight.",
  name: "Oak Shield",
  stackable: false,
  icon: { name: "shield", color: "#AD8257" },
  equipment: {
    kind: "wearable",
    slot: "off-hand",
    bonuses: {
      defense: { melee: 7, ranged: 9, magic: 0 },
    },
  },
} satisfies ItemDefinition;
