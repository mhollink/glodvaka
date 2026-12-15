import type { ItemDefinition } from "@glodvaka/domain";

export const reinforcedElderwoodShield = {
  value: 15_435,
  id: "reinforced-elderwood-shield",
  category: "shield",
  tier: 7,
  description:
    "Reinforced elderwood, carrying the stillness of the oldest groves into battle.",
  name: "Reinforced Elderwood Shield",
  stackable: false,
  icon: { name: "shield", color: "#A995C2" },
  equipment: {
    kind: "wearable",
    slot: "off-hand",
    bonuses: {
      defense: { melee: 65, ranged: 72, magic: -6 },
    },
    requirements: [{ skillId: "defense", level: 75 }],
  },
} satisfies ItemDefinition;
