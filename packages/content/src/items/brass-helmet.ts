import type { ItemDefinition } from "@glodvaka/domain";

export const brassHelmet = {
  id: "brass-helmet",
  name: "Brass Helmet",
  stackable: false,
  icon: { name: "helmet", color: "#D5AC70" },
  equipment: {
    kind: "wearable",
    slot: "head",
    bonuses: {
      defense: {
        melee: 4,
        ranged: 3,
        magic: -1,
      },
    },
  },
} satisfies ItemDefinition;
