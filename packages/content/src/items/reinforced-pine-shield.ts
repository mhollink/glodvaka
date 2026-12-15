import type { ItemDefinition } from "@glodvaka/domain";

export const reinforcedPineShield = {
  value: 670,
  id: "reinforced-pine-shield",
  category: "shield",
  tier: 4,
  description:
    "A pine shield strengthened with fittings for journeys beyond the treeline.",
  name: "Reinforced Pine Shield",
  stackable: false,
  icon: { name: "shield", color: "#D3AB74" },
  equipment: {
    kind: "wearable",
    slot: "off-hand",
    bonuses: {
      defense: { melee: 26, ranged: 30, magic: -2 },
    },
    requirements: [{ skillId: "defense", level: 30 }],
  },
} satisfies ItemDefinition;
