import type { ItemDefinition } from "@glodvaka/domain";

export const blackIronOre = {
  value: 350,
  id: "black-iron-ore",
  category: "ore",
  tier: 5,
  description:
    "A jagged piece of ore yielding traces of smoke-dark black iron to the hopeful miner. A near-black gleam hides beneath its rough surface.",
  name: "Black Iron Ore",
  stackable: false,
  icon: { name: "ore", color: "#4D515C" },
} satisfies ItemDefinition;
