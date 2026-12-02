import type { ItemDefinition } from "@glodvaka/domain";

export const reinforcedIronwoodShield = {
  id: "reinforced-ironwood-shield",
  name: "Reinforced Ironwood Shield",
  stackable: false,
  icon: { name: "shield", color: "#635A50" },
  equipment: {
    kind: "wearable",
    slot: "off-hand",
    bonuses: {
      defense: { melee: 49, ranged: 55, magic: -5 },
    },
    requirements: [{ skillId: "defense", level: 60 }],
  },
} satisfies ItemDefinition;
