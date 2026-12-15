import type { ItemDefinition } from "@glodvaka/domain";

export const moonwort = {
  value: 195,
  id: "moonwort",
  category: "herb",
  tier: 5,
  description:
    "A slender herb said to look its finest in the quiet of moonlight.",
  name: "Moonwort",
  stackable: false,
  icon: { name: "leafy-green", color: "#8E9FCB" },
} satisfies ItemDefinition;
