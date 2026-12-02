import type { ItemDefinition } from "@glodvaka/domain";

export const frostboundRing = {
  id: "frostbound-ring",
  name: "Frostbound Ring",
  stackable: false,
  icon: { name: "ring", color: "#A8D9EE" },
  equipment: {
    kind: "wearable",
    slot: "ring",
    bonuses: { defense: { melee: 6, ranged: 6, magic: 18 }, accuracy: 0.04 },
    requirements: [{ skillId: "defense", level: 55 }],
  },
} satisfies ItemDefinition;
