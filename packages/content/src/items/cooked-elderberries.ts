import type { ItemDefinition } from "@glodvaka/domain";

export const cookedElderberries = {
  value: 9,
  id: "cooked-elderberries",
  category: "food",
  tier: 1,
  description:
    "Elderberries softened over gentle heat, their sharpness mellowed into dark sweetness.",
  name: "Cooked Elderberries",
  stackable: false,
  icon: { name: "berries-bowl", color: "#B789BE" },
  consumable: {
    kind: "food",
    heals: 3,
  },
} satisfies ItemDefinition;
