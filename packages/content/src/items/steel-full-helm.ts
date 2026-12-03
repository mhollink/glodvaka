import type { ItemDefinition } from "@glodvaka/domain";

export const steelFullHelm = {
  id: "steel-full-helm",
  name: "Steel Full Helm",
  stackable: false,
  icon: { name: "full-helm", color: "#8997A6" },
  equipment: {
    kind: "wearable",
    slot: "head",
    bonuses: {
      defense: { melee: 18, ranged: 14, magic: -8 },
    },
    requirements: [{ skillId: "defense", level: 30 }],
  },
} satisfies ItemDefinition;
