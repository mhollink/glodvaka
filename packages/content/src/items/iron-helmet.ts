import type { ItemDefinition } from "@glodvaka/domain";

export const ironHelmet = {
  id: "iron-helmet",
  name: "Iron Open Helm",
  stackable: false,
  icon: { name: "helmet", color: "#AAB8CA" },
  equipment: {
    kind: "wearable",
    slot: "head",
    bonuses: {
      defense: { melee: 8, ranged: 5, magic: -2 },
    },
    requirements: [{ skillId: "defense", level: 15 }],
  },
} satisfies ItemDefinition;
