import type { ItemDefinition } from "@glodvaka/domain";

export const steelPlateCuirass = {
  value: 1_140,
  id: "steel-plate-cuirass",
  category: "armour",
  tier: 3,
  description:
    "A breastplate of shaped well-tempered steel, fitted to stand between its wearer and the world. The fitted metal shines beneath the scars of hard use.",
  name: "Steel Plate Cuirass",
  stackable: false,
  icon: { name: "plate-body", color: "#8997A6" },
  equipment: {
    kind: "wearable",
    slot: "chest",
    bonuses: {
      defense: { melee: 33, ranged: 26, magic: -14 },
    },
    requirements: [{ skillId: "defense", level: 30 }],
  },
} satisfies ItemDefinition;
