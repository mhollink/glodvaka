import type { ItemDefinition } from "@glodvaka/domain";

export const dulseFishBroth = {
  id: "dulse-fish-broth",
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
