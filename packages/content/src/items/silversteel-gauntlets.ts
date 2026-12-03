import type { ItemDefinition } from "@glodvaka/domain";

export const silversteelGauntlets = {
  id: "silversteel-gauntlets",
  name: "Silversteel Gauntlets",
  stackable: false,
  icon: { name: "gloves", color: "#D3DCEB" },
  equipment: {
    kind: "wearable",
    slot: "gloves",
    bonuses: {
      defense: { melee: 8, ranged: 5, magic: 4 },
    },
    requirements: [{ skillId: "defense", level: 40 }],
  },
} satisfies ItemDefinition;
