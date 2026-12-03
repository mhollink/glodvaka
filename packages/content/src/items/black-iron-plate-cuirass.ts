import type { ItemDefinition } from "@glodvaka/domain";

export const blackIronPlateCuirass = {
  id: "black-iron-plate-cuirass",
  name: "Black Iron Plate Cuirass",
  stackable: false,
  icon: { name: "plate-body", color: "#4D515C" },
  equipment: {
    kind: "wearable",
    slot: "chest",
    bonuses: {
      defense: { melee: 58, ranged: 45, magic: -24 },
    },
    requirements: [{ skillId: "defense", level: 50 }],
  },
} satisfies ItemDefinition;
