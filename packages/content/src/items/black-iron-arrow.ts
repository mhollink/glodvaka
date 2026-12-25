import type { ItemDefinition } from "@glodvaka/domain";

export const blackIronArrow = {
  value: 31,
  id: "black-iron-arrow",
  category: "ammunition",
  tier: 5,
  description:
    "A feathered messenger, swift enough to settle an argument from a distance.",
  name: "Black Iron Arrow",
  stackable: true,
  icon: { name: "arrow", color: "#4D515C" },
} satisfies ItemDefinition;
