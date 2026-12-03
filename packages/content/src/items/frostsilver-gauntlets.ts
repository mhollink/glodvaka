import type { ItemDefinition } from "@glodvaka/domain";

export const frostsilverGauntlets = {
  id: "frostsilver-gauntlets",
  name: "Frostsilver Gauntlets",
  stackable: false,
  icon: { name: "gloves", color: "#A8D9EE" },
  equipment: {
    kind: "wearable",
    slot: "gloves",
    bonuses: {
      defense: { melee: 13, ranged: 9, magic: 9 },
    },
    requirements: [{ skillId: "defense", level: 60 }],
  },
} satisfies ItemDefinition;
