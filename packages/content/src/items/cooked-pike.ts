import type { ItemDefinition } from "@runemark/domain";

export const cookedPike = {
  id: "cooked-pike",
  name: "Pike",
  stackable: false,
  icon: { name: "fish", color: "#B5A46F" },
  consumable: {
    kind: "food",
    heals: 7,
  },
} satisfies ItemDefinition;
