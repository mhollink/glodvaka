import type { ItemDefinition } from "@glodvaka/domain";

export const blackIronIngot = {
  id: "black-iron-ingot",
  name: "Black Iron Ingot",
  stackable: false,
  icon: { name: "ingot", color: "#4D515C" },
} satisfies ItemDefinition;
