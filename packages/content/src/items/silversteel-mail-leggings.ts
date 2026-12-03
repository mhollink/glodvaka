import type { ItemDefinition } from "@glodvaka/domain";

export const silversteelMailLeggings = {
  id: "silversteel-mail-leggings",
  name: "Silversteel Mail Leggings",
  stackable: false,
  icon: { name: "mail-legs", color: "#D3DCEB" },
  equipment: {
    kind: "wearable",
    slot: "legs",
    bonuses: {
      defense: { melee: 19, ranged: 13, magic: 0 },
    },
    requirements: [{ skillId: "defense", level: 40 }],
  },
} satisfies ItemDefinition;
