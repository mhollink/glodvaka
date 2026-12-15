import type { ItemDefinition } from "@glodvaka/domain";

export const embersteelBoots = {
  value: 10_980,
  id: "embersteel-boots",
  category: "armour",
  tier: 7,
  description:
    "Heavy boots trimmed with ember-red embersteel, ready for miles of stone and mud. The dark red sheen recalls coals buried beneath ash.",
  name: "Embersteel Boots",
  stackable: false,
  icon: { name: "boots", color: "#D85D39" },
  equipment: {
    kind: "wearable",
    slot: "boots",
    bonuses: {
      defense: { melee: 17, ranged: 14, magic: -4 },
    },
    requirements: [{ skillId: "defense", level: 75 }],
  },
} satisfies ItemDefinition;
