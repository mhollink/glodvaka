import type { ItemDefinition } from "@glodvaka/domain";

export const embersteelOre = {
  value: 2_300,
  id: "embersteel-ore",
  category: "ore",
  tier: 7,
  description:
    "A jagged piece of ore yielding traces of ember-red embersteel to the hopeful miner. Its smouldering colour seems reluctant to leave the furnace.",
  name: "Embersteel Ore",
  stackable: false,
  icon: { name: "ore", color: "#D85D39" },
} satisfies ItemDefinition;
