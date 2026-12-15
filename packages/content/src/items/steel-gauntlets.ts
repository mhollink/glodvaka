import type { ItemDefinition } from "@glodvaka/domain";

export const steelGauntlets = {
  value: 285,
  id: "steel-gauntlets",
  category: "armour",
  tier: 3,
  description:
    "Articulated gauntlets of well-tempered steel, fitted for a firm grip when courage wavers. The fitted metal shines beneath the scars of hard use.",
  name: "Steel Gauntlets",
  stackable: false,
  icon: { name: "gloves", color: "#8997A6" },
  equipment: {
    kind: "wearable",
    slot: "gloves",
    bonuses: {
      defense: { melee: 6, ranged: 4, magic: -2 },
    },
    requirements: [{ skillId: "defense", level: 30 }],
  },
} satisfies ItemDefinition;
