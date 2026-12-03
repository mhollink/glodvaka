import type { ItemDefinition } from "@glodvaka/domain";

export const brassBoots = {
  id: "brass-boots",
  description:
    "Heavy boots trimmed with warm golden brass, ready for miles of stone and mud. A warm brass gleam catches at every rivet.",
  name: "Brass Boots",
  stackable: false,
  icon: { name: "boots", color: "#D5AC70" },
  equipment: {
    kind: "wearable",
    slot: "boots",
    bonuses: {
      defense: { melee: 2, ranged: 2, magic: -1 },
    },
    requirements: [{ skillId: "defense", level: 1 }],
  },
} satisfies ItemDefinition;
