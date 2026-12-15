import type { ItemDefinition } from "@glodvaka/domain";

export const ancientAmulet = {
  value: 1_000,
  id: "ancient-amulet",
  category: "jewellery",
  tier: 3,
  description:
    "A weathered charm from a forgotten age, its carved symbols still resisting the dark.",
  name: "Ancient Amulet",
  stackable: false,
  icon: {
    name: "amulet",
    color: "#D6BD76",
  },
  equipment: {
    kind: "wearable",
    slot: "neck",
    bonuses: {
      maxHit: 2,
      defense: {
        melee: 0,
        ranged: 0,
        magic: 8,
      },
    },
    requirements: [{ skillId: "constitution", level: 30 }],
  },
} satisfies ItemDefinition;
