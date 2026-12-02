import type { ItemDefinition } from "@glodvaka/domain";

export const frostsilverHelmet = {
  id: "frostsilver-helmet",
  name: "Frostsilver Open Helm",
  stackable: false,
  icon: { name: "helmet", color: "#A8D9EE" },
  equipment: {
    kind: "wearable",
    slot: "head",
    bonuses: {
      defense: { melee: 26, ranged: 17, magic: 5 },
    },
    requirements: [{ skillId: "defense", level: 60 }],
  },
} satisfies ItemDefinition;
