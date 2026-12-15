import type { ItemDefinition } from "@glodvaka/domain";

export const reinforcedIronwoodShield = {
  value: 6_180,
  id: "reinforced-ironwood-shield",
  category: "shield",
  tier: 6,
  description:
    "Ironwood braced and bound, made for those who refuse to yield ground.",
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
