import type { ItemDefinition } from "@glodvaka/domain";

export const wheat = {
  id: "wheat",
  description:
    "A bundle of ripe golden grain, the quiet beginning of a good loaf.",
  name: "Wheat",
  stackable: false,
  icon: { name: "wheat", color: "#D9B76A" },
} satisfies ItemDefinition;
