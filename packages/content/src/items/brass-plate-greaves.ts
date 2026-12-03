import type { ItemDefinition } from "@glodvaka/domain";

export const brassPlateGreaves = {
  id: "brass-plate-greaves",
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
