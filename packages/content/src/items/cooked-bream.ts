import type { ItemDefinition } from "@runemark/domain";

export const cookedBream = {
  id: "cooked-bream",
  name: "Bream",
  stackable: false,
  icon: { name: "fish", color: "#D2AD72" },
  consumable: {
    kind: "food",
    heals: 5,
  },
} satisfies ItemDefinition;
