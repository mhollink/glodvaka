import type { ItemDefinition } from "@glodvaka/domain";

export const pineShield = {
  value: 390,
  id: "pine-shield",
  category: "shield",
  tier: 4,
  description: "A light pine shield, sturdy enough to face a rough road.",
  name: "Pine Shield",
  stackable: false,
  icon: { name: "shield", color: "#D3AB74" },
  equipment: {
    kind: "wearable",
    slot: "off-hand",
    bonuses: {
      defense: { melee: 18, ranged: 22, magic: 1 },
    },
    requirements: [{ skillId: "defense", level: 30 }],
  },
} satisfies ItemDefinition;
