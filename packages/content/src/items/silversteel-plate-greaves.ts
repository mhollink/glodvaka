import type { ItemDefinition } from "@glodvaka/domain";

export const silversteelPlateGreaves = {
  value: 2_115,
  id: "silversteel-plate-greaves",
  category: "armour",
  tier: 4,
  description:
    "Shaped greaves of pale silversteel, guarding each step across unfriendly ground. The pale metal catches the smallest light in the darkest hall.",
  name: "Silversteel Plate Greaves",
  stackable: false,
  icon: { name: "plate-legs", color: "#D3DCEB" },
  equipment: {
    kind: "wearable",
    slot: "legs",
    bonuses: {
      defense: { melee: 28, ranged: 23, magic: -7 },
    },
    requirements: [{ skillId: "defense", level: 40 }],
  },
} satisfies ItemDefinition;
