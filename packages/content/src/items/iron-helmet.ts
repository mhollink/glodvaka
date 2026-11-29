import type { ItemDefinition } from "@runemark/domain";

export const ironHelmet = {
  id: "iron-helmet",
  name: "Iron Helmet",
  stackable: false,
  icon: { name: "helmet", color: "#AAB8CA" },
  equipment: {
    kind: "wearable",
    slot: "chest",
    bonuses: {
      defense: {
        melee: 8,
        ranged: 5,
        magic: -2,
      },
    },
    requirements: [
      {skillId: "defense", level: 15}
    ]
  },
} satisfies ItemDefinition;
