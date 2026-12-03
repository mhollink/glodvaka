import type { ItemDefinition } from "@glodvaka/domain";

export const rawSalmon = {
  id: "raw-salmon",
  description: "A bright-scaled salmon caught on its long journey upstream.",
  name: "Raw Salmon",
  stackable: false,
  icon: { name: "fish", color: "#DA857C" },
} satisfies ItemDefinition;
