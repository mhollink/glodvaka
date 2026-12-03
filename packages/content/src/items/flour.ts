import type { ItemDefinition } from "@glodvaka/domain";

export const flour = {
  id: "flour",
  description:
    "Finely milled grain, pale as fresh snow and full of possibilities.",
  name: "Flour",
  stackable: false,
  icon: { name: "flour", color: "#E6DCC1" },
} satisfies ItemDefinition;
