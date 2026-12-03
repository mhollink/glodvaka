import type { ItemDefinition } from "@glodvaka/domain";

export const embersteelPlateCuirass = {
  id: "embersteel-plate-cuirass",
  name: "Embersteel Plate Cuirass",
  stackable: false,
  icon: { name: "plate-body", color: "#D85D39" },
  equipment: {
    kind: "wearable",
    slot: "chest",
    bonuses: {
      defense: { melee: 94, ranged: 72, magic: -38 },
    },
    requirements: [{ skillId: "defense", level: 75 }],
  },
} satisfies ItemDefinition;
