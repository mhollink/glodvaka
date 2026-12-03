import type { ItemDefinition } from "@glodvaka/domain";

export const dulseFishBroth = {
  id: "dulse-fish-broth",
  description:
    "A humble bowl of fish and red seaweed, rich with the taste of the shore.",
  name: "Dulse Fish Broth",
  stackable: false,
  icon: {
    name: "cooking-pot",
    color: "#C79562",
  },
  consumable: {
    kind: "food",
    heals: 16,
  },
} satisfies ItemDefinition;
