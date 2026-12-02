import type { ItemDefinition } from "@glodvaka/domain";

export const yewShield = {
  id: "yew-shield",
  name: "Yew Shield",
  stackable: false,
  icon: { name: "shield", color: "#A46145" },
  equipment: {
    kind: "wearable",
    slot: "off-hand",
    bonuses: {
      defense: { melee: 25, ranged: 30, magic: 2 },
    },
    requirements: [{ skillId: "defense", level: 50 }],
  },
} satisfies ItemDefinition;
