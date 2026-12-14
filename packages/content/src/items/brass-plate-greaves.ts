import type { ItemDefinition } from "@glodvaka/domain";

export const brassPlateGreaves = {
  value: 135,
  id: "brass-plate-greaves",
  category: "armour",
  tier: 1,
  description:
    "Shaped greaves of warm golden brass, guarding each step across unfriendly ground. A warm brass gleam catches at every rivet.",
  name: "Brass Plate Greaves",
  stackable: false,
  icon: { name: "mail-legs", color: "#D5AC70" },
  equipment: {
    kind: "wearable",
    slot: "legs",
    bonuses: {
      defense: { melee: 8, ranged: 6, magic: -4 },
    },
    requirements: [{ skillId: "defense", level: 1 }],
  },
} satisfies ItemDefinition;
