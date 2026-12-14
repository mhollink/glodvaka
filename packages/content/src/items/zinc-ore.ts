import type { ItemDefinition } from "@glodvaka/domain";

export const zincOre = {
  value: 5,
  id: "zinc-ore",
  category: "ore",
  tier: 1,
  description:
    "Dull grey ore that hides its worth until the furnace works its craft.",
  name: "Zinc Ore",
  stackable: false,
  icon: { name: "ore", color: "#B0BFC5" },
} satisfies ItemDefinition;
