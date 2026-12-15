import type { ItemDefinition } from "@glodvaka/domain";

export const rawSalmon = {
  value: 110,
  id: "raw-salmon",
  category: "raw-fish",
  tier: 4,
  description: "A bright-scaled salmon caught on its long journey upstream.",
  name: "Raw Salmon",
  stackable: false,
  icon: { name: "fish", color: "#DA857C" },
} satisfies ItemDefinition;
