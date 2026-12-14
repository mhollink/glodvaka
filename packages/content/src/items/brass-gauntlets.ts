import type { ItemDefinition } from "@glodvaka/domain";

export const brassGauntlets = {
  value: 45,
  id: "brass-gauntlets",
  category: "armour",
  tier: 1,
  description:
    "Articulated gauntlets of warm golden brass, fitted for a firm grip when courage wavers. A warm brass gleam catches at every rivet.",
  name: "Brass Gauntlets",
  stackable: false,
  icon: { name: "gloves", color: "#D5AC70" },
  equipment: {
    kind: "wearable",
    slot: "gloves",
    bonuses: {
      defense: { melee: 2, ranged: 1, magic: -1 },
    },
    requirements: [{ skillId: "defense", level: 1 }],
  },
} satisfies ItemDefinition;
