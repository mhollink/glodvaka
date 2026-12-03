import type { ItemDefinition } from "@glodvaka/domain";

export const cookedBream = {
  id: "cooked-bream",
  description: "Delicately cooked bream with a mild, river-fresh flavour.",
  name: "Bream",
  stackable: false,
  icon: { name: "fish", color: "#D2AD72" },
  consumable: {
    kind: "food",
    heals: 5,
  },
} satisfies ItemDefinition;
