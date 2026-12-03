import type { ItemDefinition } from "@glodvaka/domain";

export const silversteelPlateGreaves = {
  id: "silversteel-plate-greaves",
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
