import type { ItemDefinition } from "@glodvaka/domain";

export const blackIronIngot = {
  value: 585,
  id: "black-iron-ingot",
  category: "ingot",
  tier: 5,
  description:
    "A solid ingot of smoke-dark black iron, the promise of future craft held in the hand. A near-black gleam hides beneath its rough surface.",
  name: "Black Iron Ingot",
  stackable: false,
  icon: { name: "ingot", color: "#4D515C" },
} satisfies ItemDefinition;
