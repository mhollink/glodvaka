import type { ItemDefinition } from "@glodvaka/domain";

export const ironPlateGreaves = {
  id: "iron-plate-greaves",
  name: "Iron Plate Greaves",
  stackable: false,
  icon: { name: "plate-legs", color: "#AAB8CA" },
  equipment: {
    kind: "wearable",
    slot: "legs",
    bonuses: {
      defense: { melee: 15, ranged: 12, magic: -7 },
    },
    requirements: [{ skillId: "defense", level: 15 }],
  },
} satisfies ItemDefinition;
