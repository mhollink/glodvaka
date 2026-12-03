import type { ItemDefinition } from "@glodvaka/domain";

export const copperOre = {
  id: "copper-ore",
  description:
    "Reddish stone flecked with copper, the beginning of many a smith's ambition.",
  name: "Copper Ore",
  stackable: false,
  icon: { name: "ore", color: "#D58C59" },
} satisfies ItemDefinition;
