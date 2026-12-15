import type { ItemDefinition } from "@glodvaka/domain";

export const blackIronMailLeggings = {
  value: 3_510,
  id: "black-iron-mail-leggings",
  category: "armour",
  tier: 5,
  description:
    "Interlocked rings of smoke-dark black iron, draped to protect without stealing every step. Soot-dark plates give it a grim and unyielding look.",
  name: "Black Iron Mail Leggings",
  stackable: false,
  icon: { name: "mail-legs", color: "#4D515C" },
  equipment: {
    kind: "wearable",
    slot: "legs",
    bonuses: {
      defense: { melee: 26, ranged: 18, magic: -8 },
    },
    requirements: [{ skillId: "defense", level: 50 }],
  },
} satisfies ItemDefinition;
