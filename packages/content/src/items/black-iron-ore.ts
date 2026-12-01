import type { ItemDefinition } from "@glodvaka/domain";

export const blackIronOre = {
  id: "black-iron-ore",
  name: "Black Iron Ore",
  stackable: false,
  icon: { name: "ore", color: "#4D515C" },
} satisfies ItemDefinition;
