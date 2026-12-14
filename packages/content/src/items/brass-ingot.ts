import type { ItemDefinition } from "@glodvaka/domain";

export const brassIngot = {
  value: 15,
  id: "brass-ingot",
  category: "ingot",
  tier: 1,
  description:
    "A solid ingot of warm golden brass, the promise of future craft held in the hand. The soft golden tint marks it out among common stones.",
  name: "Brass Ingot",
  stackable: false,
  icon: { name: "ingot", color: "#D5AC70" },
} satisfies ItemDefinition;
