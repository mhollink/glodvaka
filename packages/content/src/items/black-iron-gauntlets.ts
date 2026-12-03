import type { ItemDefinition } from "@glodvaka/domain";

export const blackIronGauntlets = {
  id: "black-iron-gauntlets",
  name: "Black Iron Gauntlets",
  stackable: false,
  icon: { name: "gloves", color: "#4D515C" },
  equipment: {
    kind: "wearable",
    slot: "gloves",
    bonuses: {
      defense: { melee: 11, ranged: 7, magic: -3 },
    },
    requirements: [{ skillId: "defense", level: 50 }],
  },
} satisfies ItemDefinition;
