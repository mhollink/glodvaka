import type { ItemDefinition } from "@glodvaka/domain";

export const frostsilverOre = {
  value: 900,
  id: "frostsilver-ore",
  category: "ore",
  tier: 6,
  description:
    "A jagged piece of ore yielding traces of ice-bright frostsilver to the hopeful miner. It gleams like ice hidden in the heart of the mountain.",
  name: "Frostsilver Ore",
  stackable: false,
  icon: { name: "ore", color: "#A8D9EE" },
} satisfies ItemDefinition;
