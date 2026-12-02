import type { ItemDefinition } from "@glodvaka/domain";

export const reinforcedBirchShield = {
  id: "reinforced-birch-shield",
  name: "Reinforced Birch Shield",
  stackable: false,
  icon: { name: "shield", color: "#E2D6BF" },
  equipment: {
    kind: "wearable",
    slot: "off-hand",
    bonuses: {
      defense: { melee: 9, ranged: 11, magic: -1 },
    },
  },
} satisfies ItemDefinition;
