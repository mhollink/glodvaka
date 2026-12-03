import type { ItemDefinition } from "@glodvaka/domain";

export const silversteelFullHelm = {
  id: "silversteel-full-helm",
  name: "Silversteel Full Helm",
  stackable: false,
  icon: { name: "full-helm", color: "#D3DCEB" },
  equipment: {
    kind: "wearable",
    slot: "head",
    bonuses: {
      defense: { melee: 23, ranged: 17, magic: -3 },
    },
    requirements: [{ skillId: "defense", level: 40 }],
  },
} satisfies ItemDefinition;
