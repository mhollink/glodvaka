import type { ItemDefinition } from "@glodvaka/domain";

export const rawHerring = {
  value: 20,
  id: "raw-herring",
  category: "raw-fish",
  tier: 2,
  description: "A slender, silver herring, one of the sea's humbler gifts.",
  name: "Raw Herring",
  stackable: false,
  icon: { name: "fish", color: "#9AB9D1" },
} satisfies ItemDefinition;
