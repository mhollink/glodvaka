import type { ItemDefinition } from "@glodvaka/domain";

export const silversteelMailLeggings = {
  value: 1_410,
  id: "silversteel-mail-leggings",
  category: "armour",
  tier: 4,
  description:
    "Interlocked rings of pale silversteel, draped to protect without stealing every step. The pale metal catches the smallest light in the darkest hall.",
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
