import type { ItemDefinition } from "@glodvaka/domain";

export const silversteelPlateCuirass = {
  id: "silversteel-plate-cuirass",
  name: "Silversteel Plate Cuirass",
  stackable: false,
  icon: { name: "plate-body", color: "#D3DCEB" },
  equipment: {
    kind: "wearable",
    slot: "chest",
    bonuses: {
      defense: { melee: 41, ranged: 32, magic: -11 },
    },
    requirements: [{ skillId: "defense", level: 40 }],
  },
} satisfies ItemDefinition;
