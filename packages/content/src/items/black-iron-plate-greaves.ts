import type { ItemDefinition } from "@glodvaka/domain";

export const blackIronPlateGreaves = {
  id: "black-iron-plate-greaves",
  name: "Black Iron Plate Greaves",
  stackable: false,
  icon: { name: "mail-legs", color: "#4D515C" },
  equipment: {
    kind: "wearable",
    slot: "legs",
    bonuses: {
      defense: { melee: 39, ranged: 32, magic: -18 },
    },
    requirements: [{ skillId: "defense", level: 50 }],
  },
} satisfies ItemDefinition;
