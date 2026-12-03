import type { ItemDefinition } from "@glodvaka/domain";

export const steelMailLeggings = {
  id: "steel-mail-leggings",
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
