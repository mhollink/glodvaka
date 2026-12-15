import type { ItemDefinition } from "@glodvaka/domain";

export const frostsilverPlateCuirass = {
  value: 17_580,
  id: "frostsilver-plate-cuirass",
  category: "armour",
  tier: 6,
  description:
    "A breastplate of shaped ice-bright frostsilver, fitted to stand between its wearer and the world. Frost-coloured metal recalls the stillness of northern snows.",
  name: "Frostsilver Plate Cuirass",
  stackable: false,
  icon: { name: "plate-body", color: "#A8D9EE" },
  equipment: {
    kind: "wearable",
    slot: "chest",
    bonuses: {
      defense: { melee: 72, ranged: 55, magic: -17 },
    },
    requirements: [{ skillId: "defense", level: 60 }],
  },
} satisfies ItemDefinition;
