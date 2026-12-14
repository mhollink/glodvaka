import type { ItemDefinition } from "@glodvaka/domain";

export const steelPlateGreaves = {
  value: 360,
  id: "steel-plate-greaves",
  category: "armour",
  tier: 3,
  description:
    "Shaped greaves of well-tempered steel, guarding each step across unfriendly ground. The fitted metal shines beneath the scars of hard use.",
  name: "Steel Plate Greaves",
  stackable: false,
  icon: { name: "plate-legs", color: "#8997A6" },
  equipment: {
    kind: "wearable",
    slot: "legs",
    bonuses: {
      defense: { melee: 23, ranged: 18, magic: -11 },
    },
    requirements: [{ skillId: "defense", level: 30 }],
  },
} satisfies ItemDefinition;
