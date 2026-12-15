import type { ItemDefinition } from "@glodvaka/domain";

export const frostsilverGauntlets = {
  value: 4_395,
  id: "frostsilver-gauntlets",
  category: "armour",
  tier: 6,
  description:
    "Articulated gauntlets of ice-bright frostsilver, fitted for a firm grip when courage wavers. Frost-coloured metal recalls the stillness of northern snows.",
  name: "Frostsilver Gauntlets",
  stackable: false,
  icon: { name: "gloves", color: "#A8D9EE" },
  equipment: {
    kind: "wearable",
    slot: "gloves",
    bonuses: {
      defense: { melee: 13, ranged: 9, magic: 9 },
    },
    requirements: [{ skillId: "defense", level: 60 }],
  },
} satisfies ItemDefinition;
