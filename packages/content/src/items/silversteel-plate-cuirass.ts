import type { ItemDefinition } from "@glodvaka/domain";

export const silversteelPlateCuirass = {
  value: 2_820,
  id: "silversteel-plate-cuirass",
  category: "armour",
  tier: 4,
  description:
    "A breastplate of shaped pale silversteel, fitted to stand between its wearer and the world. The pale metal catches the smallest light in the darkest hall.",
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
