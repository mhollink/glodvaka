import type { ItemDefinition } from "@glodvaka/domain";

export const blackIronHelmet = {
  id: "black-iron-helmet",
  name: "Black Iron Open Helm",
  stackable: false,
  icon: { name: "helmet", color: "#4D515C" },
  equipment: {
    kind: "wearable",
    slot: "head",
    bonuses: {
      defense: { melee: 21, ranged: 14, magic: -5 },
    },
    requirements: [{ skillId: "defense", level: 50 }],
  },
} satisfies ItemDefinition;
