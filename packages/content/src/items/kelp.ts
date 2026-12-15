import type { ItemDefinition } from "@glodvaka/domain";

export const kelp = {
  value: 125,
  id: "kelp",
  category: "seaweed",
  tier: 4,
  description:
    "Long ribbons of seaweed, tough from a lifetime of wrestling with the tide.",
  name: "Kelp",
  stackable: false,
  icon: { name: "sprout", color: "#677A40" },
} satisfies ItemDefinition;
