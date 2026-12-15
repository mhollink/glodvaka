import type { ItemDefinition } from "@glodvaka/domain";

export const silversteelIngot = {
  value: 235,
  id: "silversteel-ingot",
  category: "ingot",
  tier: 4,
  description:
    "A solid ingot of pale silversteel, the promise of future craft held in the hand. A bright silver gleam hints at the craft it might become.",
  name: "Silversteel Ingot",
  stackable: false,
  icon: { name: "ingot", color: "#D3DCEB" },
} satisfies ItemDefinition;
