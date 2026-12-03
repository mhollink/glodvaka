import type { ItemDefinition } from "@glodvaka/domain";

export const ironPlateCuirass = {
  id: "iron-plate-cuirass",
  name: "Iron Plate Cuirass",
  stackable: false,
  icon: { name: "plate-body", color: "#AAB8CA" },
  equipment: {
    kind: "wearable",
    slot: "chest",
    bonuses: {
      defense: { melee: 22, ranged: 17, magic: -9 },
    },
    requirements: [{ skillId: "defense", level: 15 }],
  },
} satisfies ItemDefinition;
