import type { ItemDefinition } from "@glodvaka/domain";

export const embersteelPlateCuirass = {
  value: 43_920,
  id: "embersteel-plate-cuirass",
  category: "armour",
  tier: 7,
  description:
    "A breastplate of shaped ember-red embersteel, fitted to stand between its wearer and the world. The dark red sheen recalls coals buried beneath ash.",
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
