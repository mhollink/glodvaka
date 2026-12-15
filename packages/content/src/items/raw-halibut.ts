import type { ItemDefinition } from "@glodvaka/domain";

export const rawHalibut = {
  value: 275,
  id: "raw-halibut",
  category: "raw-fish",
  tier: 5,
  description: "A broad, powerful halibut pulled from the deep, cold sea.",
  name: "Raw Halibut",
  stackable: false,
  icon: { name: "fish", color: "#75858D" },
} satisfies ItemDefinition;
