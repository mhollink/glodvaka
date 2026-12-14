import type { ItemDefinition } from "@glodvaka/domain";

export const brassHelmet = {
  value: 60,
  id: "brass-helmet",
  category: "armour",
  tier: 1,
  description:
    "A straightforward helmet of warm golden brass, plain enough to trust in a hard fight. A warm brass gleam catches at every rivet.",
  name: "Brass Open Helm",
  stackable: false,
  icon: { name: "helm", color: "#D5AC70" },
  equipment: {
    kind: "wearable",
    slot: "head",
    bonuses: {
      defense: { melee: 4, ranged: 3, magic: -1 },
    },
    requirements: [{ skillId: "defense", level: 1 }],
  },
} satisfies ItemDefinition;
