import type { ItemDefinition } from "@glodvaka/domain";

export const rootwardensGrips = {
  id: "rootwardens-grips",
  name: "Rootwarden's Grips",
  category: "armour",
  tier: 4,
  description:
    "Supple gloves traced with pale runes copied from ancient roots. The stitching seems to drink in stray sparks of magic, leaving the wearer's hands untouched.",
  stackable: false,
  icon: { name: "gloves", color: "#AE92D7" },
  equipment: {
    kind: "wearable",
    slot: "gloves",
    bonuses: {
      defense: { melee: 8, ranged: 7, magic: 15 },
    },
    requirements: [{ skillId: "defense", level: 40 }],
  },
} satisfies ItemDefinition;
