import type { ItemDefinition } from "@glodvaka/domain";

export const reinforcedWillowShield = {
  value: 189,
  id: "reinforced-willow-shield",
  category: "shield",
  tier: 3,
  description:
    "Willow wood strengthened by careful bindings, where flexibility meets resolve.",
  name: "Reinforced Willow Shield",
  stackable: false,
  icon: { name: "shield", color: "#98AC72" },
  equipment: {
    kind: "wearable",
    slot: "off-hand",
    bonuses: {
      defense: { melee: 17, ranged: 20, magic: -1 },
    },
    requirements: [{ skillId: "defense", level: 15 }],
  },
} satisfies ItemDefinition;
