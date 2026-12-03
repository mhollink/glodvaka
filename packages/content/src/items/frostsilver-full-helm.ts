import type { ItemDefinition } from "@glodvaka/domain";

export const frostsilverFullHelm = {
  id: "frostsilver-full-helm",
  name: "Frostsilver Full Helm",
  stackable: false,
  icon: { name: "full-helm", color: "#A8D9EE" },
  equipment: {
    kind: "wearable",
    slot: "head",
    bonuses: {
      defense: { melee: 39, ranged: 29, magic: -4 },
    },
    requirements: [{ skillId: "defense", level: 60 }],
  },
} satisfies ItemDefinition;
