import type { ItemDefinition } from "@glodvaka/domain";

export const brassFullHelm = {
  value: 90,
  id: "brass-full-helm",
  category: "armour",
  tier: 1,
  description:
    "A closed helm of warm golden brass, turning the world into a narrow view beyond its visor. A warm brass gleam catches at every rivet.",
  name: "Brass Full Helm",
  stackable: false,
  icon: { name: "full-helm", color: "#D5AC70" },
  equipment: {
    kind: "wearable",
    slot: "head",
    bonuses: {
      defense: { melee: 6, ranged: 5, magic: -3 },
    },
    requirements: [{ skillId: "defense", level: 1 }],
  },
} satisfies ItemDefinition;
