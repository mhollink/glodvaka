import type { ItemDefinition } from "@glodvaka/domain";

export const embersteelMailLeggings = {
  value: 21_960,
  id: "embersteel-mail-leggings",
  category: "armour",
  tier: 7,
  description:
    "Interlocked rings of ember-red embersteel, draped to protect without stealing every step. The dark red sheen recalls coals buried beneath ash.",
  name: "Embersteel Mail Leggings",
  stackable: false,
  icon: { name: "mail-legs", color: "#D85D39" },
  equipment: {
    kind: "wearable",
    slot: "legs",
    bonuses: {
      defense: { melee: 43, ranged: 30, magic: -13 },
    },
    requirements: [{ skillId: "defense", level: 75 }],
  },
} satisfies ItemDefinition;
