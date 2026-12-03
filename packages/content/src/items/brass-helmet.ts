import type { ItemDefinition } from "@glodvaka/domain";

export const brassHelmet = {
  id: "brass-helmet",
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
