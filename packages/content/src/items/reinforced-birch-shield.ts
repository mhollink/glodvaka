import type { ItemDefinition } from "@glodvaka/domain";

export const reinforcedBirchShield = {
  value: 55,
  id: "reinforced-birch-shield",
  category: "shield",
  tier: 1,
  description:
    "A reinforced birch shield, light in appearance but firmly bound.",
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
