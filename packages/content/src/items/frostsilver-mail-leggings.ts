import type { ItemDefinition } from "@glodvaka/domain";

export const frostsilverMailLeggings = {
  value: 8_790,
  id: "frostsilver-mail-leggings",
  category: "armour",
  tier: 6,
  description:
    "Interlocked rings of ice-bright frostsilver, draped to protect without stealing every step. Frost-coloured metal recalls the stillness of northern snows.",
  name: "Frostsilver Mail Leggings",
  stackable: false,
  icon: { name: "mail-legs", color: "#A8D9EE" },
  equipment: {
    kind: "wearable",
    slot: "legs",
    bonuses: {
      defense: { melee: 33, ranged: 23, magic: 2 },
    },
    requirements: [{ skillId: "defense", level: 60 }],
  },
} satisfies ItemDefinition;
