import type { ItemDefinition } from "@glodvaka/domain";

export const brassFullHelm = {
  id: "brass-full-helm",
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
