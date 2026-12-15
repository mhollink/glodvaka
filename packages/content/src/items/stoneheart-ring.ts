import type { ItemDefinition } from "@glodvaka/domain";

export const stoneheartRing = {
  value: 15_000,
  id: "stoneheart-ring",
  category: "jewellery",
  description:
    "A weathered ring with a stony centre, steady and unyielding in the hand.",
  name: "Stoneheart Ring",
  stackable: false,
  icon: { name: "ring", color: "#9A9186" },
  equipment: {
    kind: "wearable",
    slot: "ring",
    bonuses: { defense: { melee: 24, ranged: 16, magic: 5 } },
  },
} satisfies ItemDefinition;
