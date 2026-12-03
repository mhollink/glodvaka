import type { ItemDefinition } from "@glodvaka/domain";

export const rawPike = {
  id: "raw-pike",
  description:
    "A fierce freshwater predator with a mouth full of needle-sharp teeth.",
  name: "Raw Pike",
  stackable: false,
  icon: { name: "fish", color: "#94AB79" },
} satisfies ItemDefinition;
