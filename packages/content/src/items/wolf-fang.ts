import type { ItemDefinition } from "@glodvaka/domain";

export const wolfFang = {
  value: 22,
  id: "wolf-fang",
  category: "monster-drop",
  description: "A pointed trophy from a hunter that rarely travelled alone.",
  name: "Wolf Fang",
  stackable: true,
  icon: { name: "fang", color: "#E1DED2" },
} satisfies ItemDefinition;
