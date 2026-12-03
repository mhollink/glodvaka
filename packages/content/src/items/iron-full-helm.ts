import type { ItemDefinition } from "@glodvaka/domain";

export const ironFullHelm = {
  id: "iron-full-helm",
  name: "Iron Full Helm",
  stackable: false,
  icon: { name: "full-helm", color: "#AAB8CA" },
  equipment: {
    kind: "wearable",
    slot: "head",
    bonuses: {
      defense: { melee: 12, ranged: 9, magic: -5 },
    },
    requirements: [{ skillId: "defense", level: 15 }],
  },
} satisfies ItemDefinition;
