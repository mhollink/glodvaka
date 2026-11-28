import type { ItemDefinition } from "@runemark/domain";

export const zincOre = {
  id: "zinc-ore",
  name: "Zinc Ore",
  stackable: false,
  icon: { name: "ore", color: "#B0BFC5" },
} satisfies ItemDefinition;
