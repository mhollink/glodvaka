import type { ItemDefinition } from "@glodvaka/domain";

export const silverleaf = {
  value: 78,
  id: "silverleaf",
  category: "herb",
  tier: 4,
  description:
    "An herb with shimmering leaves that catch the light even under a grey sky.",
  name: "Silverleaf",
  stackable: false,
  icon: { name: "leafy-green", color: "#B5C5B9" },
} satisfies ItemDefinition;
