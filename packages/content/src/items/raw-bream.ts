import type { ItemDefinition } from "@glodvaka/domain";

export const rawBream = {
  value: 6,
  id: "raw-bream",
  category: "raw-fish",
  tier: 1,
  description: "A silver-scaled freshwater bream, still smelling of the reeds.",
  name: "Raw Bream",
  stackable: false,
  icon: { name: "fish", color: "#C4BD93" },
} satisfies ItemDefinition;
