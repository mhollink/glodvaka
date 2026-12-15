import type { ItemDefinition } from "@glodvaka/domain";

export const blackIronMailShirt = {
  value: 4_680,
  id: "black-iron-mail-shirt",
  category: "armour",
  tier: 5,
  description:
    "A shirt of carefully linked smoke-dark black iron, a thousand small pieces working as one. Soot-dark plates give it a grim and unyielding look.",
  name: "Black Iron Mail Shirt",
  stackable: false,
  icon: { name: "mail-shirt", color: "#4D515C" },
  equipment: {
    kind: "wearable",
    slot: "chest",
    bonuses: {
      defense: { melee: 39, ranged: 26, magic: -11 },
    },
    requirements: [{ skillId: "defense", level: 50 }],
  },
} satisfies ItemDefinition;
