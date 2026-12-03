import type { ItemDefinition } from "@glodvaka/domain";

export const brassPlateCuirass = {
  id: "brass-plate-cuirass",
  name: "Brass Plate Cuirass",
  stackable: false,
  icon: { name: "plate-body", color: "#D5AC70" },
  equipment: {
    kind: "wearable",
    slot: "chest",
    bonuses: {
      defense: { melee: 11, ranged: 9, magic: -5 },
    },
    requirements: [{ skillId: "defense", level: 1 }],
  },
} satisfies ItemDefinition;
