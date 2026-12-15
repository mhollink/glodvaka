import type { ItemDefinition } from "@glodvaka/domain";

export const steelMailLeggings = {
  value: 570,
  id: "steel-mail-leggings",
  category: "armour",
  tier: 3,
  description:
    "Interlocked rings of well-tempered steel, draped to protect without stealing every step. The fitted metal shines beneath the scars of hard use.",
  name: "Steel Mail Leggings",
  stackable: false,
  icon: { name: "mail-legs", color: "#8997A6" },
  equipment: {
    kind: "wearable",
    slot: "legs",
    bonuses: {
      defense: { melee: 15, ranged: 11, magic: -5 },
    },
    requirements: [{ skillId: "defense", level: 30 }],
  },
} satisfies ItemDefinition;
