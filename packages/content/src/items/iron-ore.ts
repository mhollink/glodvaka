import type { ItemDefinition } from "@glodvaka/domain";

export const ironOre = {
  value: 25,
  id: "iron-ore",
  category: "ore",
  tier: 2,
  description:
    "A jagged piece of ore yielding traces of dark forged iron to the hopeful miner. A smith can already imagine the sparks rising from it.",
  name: "Iron Ore",
  stackable: false,
  icon: { name: "ore", color: "#8290A2" },
} satisfies ItemDefinition;
