import type { ItemDefinition } from "@glodvaka/domain";

export const frostsilverMailLeggings = {
  id: "frostsilver-mail-leggings",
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
