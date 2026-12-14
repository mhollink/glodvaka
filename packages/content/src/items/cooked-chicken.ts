import type { ItemDefinition } from "@glodvaka/domain";

export const cookedChicken = {
  value: 9,
  id: "cooked-chicken",
  category: "food",
  tier: 1,
  description:
    "Golden roasted chicken, a familiar comfort on unfamiliar roads.",
  name: "Chicken",
  stackable: false,
  icon: { name: "drumstick", color: "#E0B87E" },
  consumable: {
    kind: "food",
    heals: 3,
  },
} satisfies ItemDefinition;
