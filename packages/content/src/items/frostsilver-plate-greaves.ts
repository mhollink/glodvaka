import type { ItemDefinition } from "@glodvaka/domain";

export const frostsilverPlateGreaves = {
  value: 13_185,
  id: "frostsilver-plate-greaves",
  category: "armour",
  tier: 6,
  description:
    "Shaped greaves of ice-bright frostsilver, guarding each step across unfriendly ground. Frost-coloured metal recalls the stillness of northern snows.",
  name: "Frostsilver Plate Greaves",
  stackable: false,
  icon: { name: "plate-legs", color: "#A8D9EE" },
  equipment: {
    kind: "wearable",
    slot: "legs",
    bonuses: {
      defense: { melee: 49, ranged: 39, magic: -11 },
    },
    requirements: [{ skillId: "defense", level: 60 }],
  },
} satisfies ItemDefinition;
