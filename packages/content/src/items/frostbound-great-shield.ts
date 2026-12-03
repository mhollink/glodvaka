import type { ItemDefinition } from "@glodvaka/domain";

export const frostboundGreatShield = {
  id: "frostbound-great-shield",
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
