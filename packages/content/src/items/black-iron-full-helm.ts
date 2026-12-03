import type { ItemDefinition } from "@glodvaka/domain";

export const blackIronFullHelm = {
  id: "black-iron-full-helm",
  name: "Black Iron Full Helm",
  stackable: false,
  icon: { name: "full-helm", color: "#4D515C" },
  equipment: {
    kind: "wearable",
    slot: "head",
    bonuses: {
      defense: { melee: 32, ranged: 24, magic: -13 },
    },
    requirements: [{ skillId: "defense", level: 50 }],
  },
} satisfies ItemDefinition;
