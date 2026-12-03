import type { ItemDefinition } from "@glodvaka/domain";

export const blackIronMailLeggings = {
  id: "black-iron-mail-leggings",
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
