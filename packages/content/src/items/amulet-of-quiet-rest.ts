import type { ItemDefinition } from "@glodvaka/domain";

export const amuletOfQuietRest = {
  id: "amulet-of-quiet-rest",
  name: "Amulet of Quiet Rest",
  category: "jewellery",
  tier: 2,
  description:
    "A small brass charm hung on a soft cord, given to those who tend the resting places of the dead.",
  stackable: false,
  icon: { name: "amulet", color: "#BBAA85" },
  equipment: {
    kind: "wearable",
    slot: "neck",
    bonuses: {
      maxHit: 1,
      defense: { melee: 2, ranged: 1, magic: 4 },
    },
    requirements: [{ skillId: "constitution", level: 15 }],
  },
} satisfies ItemDefinition;
