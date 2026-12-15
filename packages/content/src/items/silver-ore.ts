import type { ItemDefinition } from "@glodvaka/domain";

export const silverOre = {
  value: 100,
  id: "silver-ore",
  category: "ore",
  tier: 4,
  description:
    "Pale ore glinting between layers of rock, coveted by artisans and dreamers alike.",
  name: "Silver Ore",
  stackable: false,
  icon: { name: "ore", color: "#C3CBD5" },
} satisfies ItemDefinition;
