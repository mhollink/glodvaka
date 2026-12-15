import type { ItemDefinition } from "@glodvaka/domain";

export const reinforcedYewShield = {
  value: 2_470,
  id: "reinforced-yew-shield",
  category: "shield",
  tier: 5,
  description: "A yew shield fitted for hard travel, its dark wood held fast.",
  name: "Reinforced Yew Shield",
  stackable: false,
  icon: { name: "shield", color: "#A46145" },
  equipment: {
    kind: "wearable",
    slot: "off-hand",
    bonuses: {
      defense: { melee: 36, ranged: 41, magic: -4 },
    },
    requirements: [{ skillId: "defense", level: 50 }],
  },
} satisfies ItemDefinition;
