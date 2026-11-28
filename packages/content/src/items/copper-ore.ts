import type { ItemDefinition } from "@runemark/domain";

export const copperOre = {
  id: "copper-ore",
  name: "Copper Ore",
  stackable: false,
  icon: { name: "ore", color: "#D58C59" },
} satisfies ItemDefinition;
