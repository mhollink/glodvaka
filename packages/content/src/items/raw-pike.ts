import type { ItemDefinition } from "@glodvaka/domain";

export const rawPike = {
  value: 5,
  id: "raw-pike",
  category: "raw-fish",
  tier: 2,
  description:
    "A fierce freshwater predator with a mouth full of needle-sharp teeth.",
  name: "Raw Pike",
  stackable: false,
  icon: { name: "fish", color: "#94AB79" },
} satisfies ItemDefinition;
