import type { ItemDefinition } from "@glodvaka/domain";

export const morel = {
  value: 18,
  id: "morel",
  category: "mushroom",
  tier: 3,
  description:
    "A honeycombed forest mushroom, prized by cooks willing to search among the roots.",
  name: "Morel",
  stackable: false,
  icon: { name: "mushroom", color: "#A48A64" },
} satisfies ItemDefinition;
