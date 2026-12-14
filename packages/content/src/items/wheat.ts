import type { ItemDefinition } from "@glodvaka/domain";

export const wheat = {
  value: 4,
  id: "wheat",
  category: "ingredient",
  tier: 1,
  description:
    "A bundle of ripe golden grain, the quiet beginning of a good loaf.",
  name: "Wheat",
  stackable: false,
  icon: { name: "wheat", color: "#D9B76A" },
} satisfies ItemDefinition;
