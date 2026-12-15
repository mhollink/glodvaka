import type { ItemDefinition } from "@glodvaka/domain";

export const willowShield = {
  value: 155,
  id: "willow-shield",
  category: "shield",
  tier: 3,
  description: "A willow shield with a graceful curve and woven-looking grain.",
  name: "Willow Shield",
  stackable: false,
  icon: { name: "shield", color: "#98AC72" },
  equipment: {
    kind: "wearable",
    slot: "off-hand",
    bonuses: {
      defense: { melee: 12, ranged: 15, magic: 1 },
    },
    requirements: [{ skillId: "defense", level: 15 }],
  },
} satisfies ItemDefinition;
