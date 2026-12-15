import type { ItemDefinition } from "@glodvaka/domain";

export const ironwoodShield = {
  value: 2_440,
  id: "ironwood-shield",
  category: "shield",
  tier: 6,
  description:
    "A dark ironwood shield, more like a portable wall than a wooden board.",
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
