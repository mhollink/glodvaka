import type { ItemDefinition } from "@glodvaka/domain";

export const birchShield = {
  id: "birch-shield",
  name: "Birch Shield",
  stackable: false,
  icon: { name: "shield", color: "#D9CDB5" },
  equipment: {
    kind: "wearable",
    slot: "off-hand",
    bonuses: {
      defense: {
        melee: 4,
        ranged: 6,
      },
    },
  },
} satisfies ItemDefinition;
