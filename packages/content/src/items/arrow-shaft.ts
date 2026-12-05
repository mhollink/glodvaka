import type { ItemDefinition } from "@glodvaka/domain";

export const arrowShaft = {
  id: "arrow-shaft",
  category: "ingredient",
  tier: 1,
  description:
    "A straight length of wood, awaiting the fletching that will give it purpose.",
  name: "Arrow Shaft",
  stackable: true,
} satisfies ItemDefinition;
