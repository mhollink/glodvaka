import type { ItemDefinition } from "@glodvaka/domain";

export const stoneheartRing = {
  id: "stoneheart-ring",
  name: "Stoneheart Ring",
  stackable: false,
  icon: { name: "ring", color: "#9A9186" },
  equipment: {
    kind: "wearable",
    slot: "ring",
    bonuses: { defense: { melee: 24, ranged: 16, magic: 5 } },
    requirements: [{ skillId: "defense", level: 75 }],
  },
} satisfies ItemDefinition;
