import type { ItemDefinition } from "@glodvaka/domain";

export const brassPlateCuirass = {
  value: 180,
  id: "brass-plate-cuirass",
  category: "armour",
  tier: 1,
  description:
    "A breastplate of shaped warm golden brass, fitted to stand between its wearer and the world. A warm brass gleam catches at every rivet.",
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
