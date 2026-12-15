import type { ItemDefinition } from "@glodvaka/domain";

export const drownedAmulet = {
  value: 2_500,
  id: "drowned-amulet",
  category: "jewellery",
  tier: 4,
  description:
    "A salt-worn charm recovered from the depths, cold even beside a fire.",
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
