import type { ItemDefinition } from "@glodvaka/domain";

export const frostsilverPlateGreaves = {
  id: "frostsilver-plate-greaves",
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
