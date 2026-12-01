import type { ItemDefinition } from "@glodvaka/domain";

export const silverOre = {
  id: "silver-ore",
  name: "Silver Ore",
  stackable: false,
  icon: { name: "ore", color: "#C3CBD5" },
} satisfies ItemDefinition;
