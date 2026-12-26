import type { ItemDefinition } from "@glodvaka/domain";

export const seafarersBoots = {
  id: "seafarers-boots",
  name: "Seafarer's Boots",
  category: "armour",
  tier: 3,
  description:
    "Salt-darkened boots with reinforced soles and tightly stitched seams, made for sailors who must keep their footing when the sea turns against them.",
  stackable: false,
  icon: { name: "boots", color: "#729CA1" },
  equipment: {
    kind: "wearable",
    slot: "boots",
    bonuses: {
      defense: { melee: 5, ranged: 7, magic: 5 },
    },
    requirements: [{ skillId: "defense", level: 30 }],
  },
} satisfies ItemDefinition;
