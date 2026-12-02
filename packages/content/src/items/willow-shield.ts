import type { ItemDefinition } from "@glodvaka/domain";

export const willowShield = {
  id: "willow-shield",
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
