import type { ItemDefinition } from "@glodvaka/domain";

export const rawCod = {
  value: 45,
  id: "raw-cod",
  category: "raw-fish",
  tier: 3,
  description: "A firm white cod hauled from cold coastal waters.",
  name: "Raw Cod",
  stackable: false,
  icon: { name: "fish", color: "#B4A58A" },
} satisfies ItemDefinition;
