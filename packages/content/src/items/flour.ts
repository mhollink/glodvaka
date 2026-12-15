import type { ItemDefinition } from "@glodvaka/domain";

export const flour = {
  value: 20,
  id: "flour",
  category: "ingredient",
  tier: 1,
  description:
    "Finely milled grain, pale as fresh snow and full of possibilities.",
  name: "Flour",
  stackable: false,
  icon: { name: "flour", color: "#E6DCC1" },
} satisfies ItemDefinition;
