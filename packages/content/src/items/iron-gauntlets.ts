import type { ItemDefinition } from "@glodvaka/domain";

export const ironGauntlets = {
  id: "iron-gauntlets",
  name: "Iron Gauntlets",
  stackable: false,
  icon: { name: "gloves", color: "#AAB8CA" },
  equipment: {
    kind: "wearable",
    slot: "gloves",
    bonuses: {
      defense: { melee: 4, ranged: 3, magic: -1 },
    },
    requirements: [{ skillId: "defense", level: 15 }],
  },
} satisfies ItemDefinition;
