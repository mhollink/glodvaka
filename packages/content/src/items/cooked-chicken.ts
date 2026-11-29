import type { ItemDefinition } from "@runemark/domain";

export const cookedChicken = {
  id: "cooked-chicken",
  name: "Chicken",
  stackable: false,
  icon: { name: "drumstick", color: "#E0B87E" },
  consumable: {
    kind: "food",
    heals: 3,
  },
} satisfies ItemDefinition;
