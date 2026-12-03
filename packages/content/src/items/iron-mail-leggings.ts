import type { ItemDefinition } from "@glodvaka/domain";

export const ironMailLeggings = {
  id: "iron-mail-leggings",
  name: "Iron Mail Leggings",
  stackable: false,
  icon: { name: "mail-legs", color: "#AAB8CA" },
  equipment: {
    kind: "wearable",
    slot: "legs",
    bonuses: {
      defense: { melee: 10, ranged: 7, magic: -3 },
    },
    requirements: [{ skillId: "defense", level: 15 }],
  },
} satisfies ItemDefinition;
