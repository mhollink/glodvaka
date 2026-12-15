import type { ItemDefinition } from "@glodvaka/domain";

export const frostsilverBoots = {
  value: 4_395,
  id: "frostsilver-boots",
  category: "armour",
  tier: 6,
  description:
    "Heavy boots trimmed with ice-bright frostsilver, ready for miles of stone and mud. Frost-coloured metal recalls the stillness of northern snows.",
  name: "Frostsilver Boots",
  stackable: false,
  icon: { name: "boots", color: "#A8D9EE" },
  equipment: {
    kind: "wearable",
    slot: "boots",
    bonuses: {
      defense: { melee: 13, ranged: 10, magic: 9 },
    },
    requirements: [{ skillId: "defense", level: 60 }],
  },
} satisfies ItemDefinition;
