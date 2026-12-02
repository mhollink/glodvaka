import type { ItemDefinition } from "@glodvaka/domain";

export const ironwoodShield = {
  id: "ironwood-shield",
  name: "Ironwood Shield",
  stackable: false,
  icon: { name: "shield", color: "#635A50" },
  equipment: {
    kind: "wearable",
    slot: "off-hand",
    bonuses: {
      defense: { melee: 34, ranged: 40, magic: 2 },
    },
    requirements: [{ skillId: "defense", level: 60 }],
  },
} satisfies ItemDefinition;
