import type { ItemDefinition } from "@glodvaka/domain";

export const cookedElderberries = {
  id: "cooked-elderberries",
  name: "Cooked Elderberries",
  stackable: false,
  icon: { name: "berries-bowl", color: "#B789BE" },
  consumable: {
    kind: "food",
    heals: 3,
  },
} satisfies ItemDefinition;
