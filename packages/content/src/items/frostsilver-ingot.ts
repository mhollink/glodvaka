import type { ItemDefinition } from "@glodvaka/domain";

export const frostsilverIngot = {
  value: 1_465,
  id: "frostsilver-ingot",
  category: "ingot",
  tier: 6,
  description:
    "A solid ingot of ice-bright frostsilver, the promise of future craft held in the hand. It gleams like ice hidden in the heart of the mountain.",
  name: "Frostsilver Ingot",
  stackable: false,
  icon: { name: "ingot", color: "#A8D9EE" },
} satisfies ItemDefinition;
