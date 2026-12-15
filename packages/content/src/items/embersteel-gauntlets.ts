import type { ItemDefinition } from "@glodvaka/domain";

export const embersteelGauntlets = {
  value: 10_980,
  id: "embersteel-gauntlets",
  category: "armour",
  tier: 7,
  description:
    "Articulated gauntlets of ember-red embersteel, fitted for a firm grip when courage wavers. The dark red sheen recalls coals buried beneath ash.",
  name: "Embersteel Gauntlets",
  stackable: false,
  icon: { name: "gloves", color: "#D85D39" },
  equipment: {
    kind: "wearable",
    slot: "gloves",
    bonuses: {
      defense: { melee: 17, ranged: 11, magic: -4 },
    },
    requirements: [{ skillId: "defense", level: 75 }],
  },
} satisfies ItemDefinition;
