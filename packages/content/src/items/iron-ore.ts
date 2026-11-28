import type { ItemDefinition } from "@runemark/domain";

export const ironOre = {
  id: "iron-ore",
  name: "Iron Ore",
  stackable: false,
  icon: { name: "ore", color: "#8290A2" },
} satisfies ItemDefinition;
