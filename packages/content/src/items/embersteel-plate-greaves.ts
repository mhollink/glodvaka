import type { ItemDefinition } from "@glodvaka/domain";

export const embersteelPlateGreaves = {
  value: 32_940,
  id: "embersteel-plate-greaves",
  category: "armour",
  tier: 7,
  description:
    "Shaped greaves of ember-red embersteel, guarding each step across unfriendly ground. The dark red sheen recalls coals buried beneath ash.",
  name: "Embersteel Plate Greaves",
  stackable: false,
  icon: { name: "plate-legs", color: "#D85D39" },
  equipment: {
    kind: "wearable",
    slot: "legs",
    bonuses: {
      defense: { melee: 64, ranged: 51, magic: -30 },
    },
    requirements: [{ skillId: "defense", level: 75 }],
  },
} satisfies ItemDefinition;
