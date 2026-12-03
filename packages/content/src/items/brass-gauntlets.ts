import type { ItemDefinition } from "@glodvaka/domain";

export const brassGauntlets = {
  id: "brass-gauntlets",
  name: "Brass Gauntlets",
  stackable: false,
  icon: { name: "gloves", color: "#D5AC70" },
  equipment: {
    kind: "wearable",
    slot: "gloves",
    bonuses: {
      defense: { melee: 2, ranged: 1, magic: -1 },
    },
    requirements: [{ skillId: "defense", level: 1 }],
  },
} satisfies ItemDefinition;
