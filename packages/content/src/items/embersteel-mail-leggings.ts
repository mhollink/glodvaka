import type { ItemDefinition } from "@glodvaka/domain";

export const embersteelMailLeggings = {
  id: "embersteel-mail-leggings",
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
