import type { ItemDefinition } from "@glodvaka/domain";

export const frostboundRing = {
  value: 6_000,
  id: "frostbound-ring",
  category: "jewellery",
  description:
    "A cold silver band whose pale gleam seems untouched by the warmth of skin.",
  name: "Frostbound Ring",
  stackable: false,
  icon: { name: "ring", color: "#A8D9EE" },
  equipment: {
    kind: "wearable",
    slot: "ring",
    bonuses: { defense: { melee: 6, ranged: 6, magic: 18 }, accuracy: 0.04 },
  },
} satisfies ItemDefinition;
