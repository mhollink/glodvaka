import type { ItemDefinition } from "@glodvaka/domain";

export const frostboundGreatShield = {
  value: 25_000,
  id: "frostbound-great-shield",
  category: "shield",
  tier: 7,
  description:
    "An immense shield rimed with unnatural cold, made to face the fiercest winter.",
  name: "Frostbound Great Shield",
  stackable: false,
  icon: { name: "frostbound-shield", color: "#A8D9EE" },
  equipment: {
    kind: "wearable",
    slot: "off-hand",
    bonuses: { defense: { melee: 54, ranged: 54, magic: 30 } },
    requirements: [{ skillId: "defense", level: 80 }],
  },
} satisfies ItemDefinition;
