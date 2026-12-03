import type { ItemDefinition } from "@glodvaka/domain";

export const drownedAmulet = {
  id: "drowned-amulet",
  name: "Drowned Amulet",
  stackable: false,
  icon: { name: "amulet", color: "#679B9D" },
  equipment: {
    kind: "wearable",
    slot: "neck",
    bonuses: { defense: { melee: 3, ranged: 5, magic: 15 } },
    requirements: [{ skillId: "constitution", level: 45 }],
  },
} satisfies ItemDefinition;
