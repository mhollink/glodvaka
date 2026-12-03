import type { ItemDefinition } from "@glodvaka/domain";

export const steelPlateGreaves = {
  id: "steel-plate-greaves",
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
