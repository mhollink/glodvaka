import type { ItemDefinition } from "@glodvaka/domain";

export const silversteelGauntlets = {
  value: 705,
  id: "silversteel-gauntlets",
  category: "armour",
  tier: 4,
  description:
    "Articulated gauntlets of pale silversteel, fitted for a firm grip when courage wavers. The pale metal catches the smallest light in the darkest hall.",
  name: "Silversteel Gauntlets",
  stackable: false,
  icon: { name: "gloves", color: "#D3DCEB" },
  equipment: {
    kind: "wearable",
    slot: "gloves",
    bonuses: {
      defense: { melee: 8, ranged: 5, magic: 4 },
    },
    requirements: [{ skillId: "defense", level: 40 }],
  },
} satisfies ItemDefinition;
