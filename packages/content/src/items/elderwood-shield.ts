import type { ItemDefinition } from "@glodvaka/domain";

export const elderwoodShield = {
  value: 6_100,
  id: "elderwood-shield",
  category: "shield",
  tier: 7,
  description:
    "An elderwood shield that would not look out of place in a forgotten grove.",
  name: "Elderwood Shield",
  stackable: false,
  icon: { name: "shield", color: "#A995C2" },
  equipment: {
    kind: "wearable",
    slot: "off-hand",
    bonuses: {
      defense: { melee: 45, ranged: 52, magic: 3 },
    },
    requirements: [{ skillId: "defense", level: 75 }],
  },
} satisfies ItemDefinition;
