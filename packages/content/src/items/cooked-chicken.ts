import type { ItemDefinition } from "@runemark/domain";

export const cookedChicken = {
  id: "cooked-chicken",
  name: "Chicken",
  stackable: false,
  icon: { name: "drumstick", color: "#E0B87E" },
} satisfies ItemDefinition;
