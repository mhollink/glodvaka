import type { ItemDefinition } from "@glodvaka/domain";

export const silversteelHelmet = {
  id: "silversteel-helmet",
  name: "Silversteel Open Helm",
  stackable: false,
  icon: { name: "helmet", color: "#D3DCEB" },
  equipment: {
    kind: "wearable",
    slot: "head",
    bonuses: {
      defense: { melee: 15, ranged: 10, magic: 2 },
    },
    requirements: [{ skillId: "defense", level: 40 }],
  },
} satisfies ItemDefinition;
