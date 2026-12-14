import type { ItemDefinition } from "@glodvaka/domain";

export const yarrow = {
  value: 5,
  id: "yarrow",
  category: "herb",
  tier: 1,
  description:
    "A hardy roadside herb long gathered by wanderers and field healers.",
  name: "Yarrow",
  stackable: false,
  icon: { name: "leafy-green", color: "#B9BF79" },
} satisfies ItemDefinition;
