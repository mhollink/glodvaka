import type { ItemDefinition } from "@glodvaka/domain";

export const yewShield = {
  value: 975,
  id: "yew-shield",
  category: "shield",
  tier: 5,
  description: "A dark yew shield that bears its age with quiet dignity.",
  name: "Yew Shield",
  stackable: false,
  icon: { name: "shield", color: "#A46145" },
  equipment: {
    kind: "wearable",
    slot: "off-hand",
    bonuses: {
      defense: { melee: 25, ranged: 30, magic: 2 },
    },
    requirements: [{ skillId: "defense", level: 50 }],
  },
} satisfies ItemDefinition;
