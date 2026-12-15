import type { ItemDefinition } from "@glodvaka/domain";

export const blackIronPlateCuirass = {
  value: 7_020,
  id: "black-iron-plate-cuirass",
  category: "armour",
  tier: 5,
  description:
    "A breastplate of shaped smoke-dark black iron, fitted to stand between its wearer and the world. Soot-dark plates give it a grim and unyielding look.",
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
