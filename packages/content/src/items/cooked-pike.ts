import type { ItemDefinition } from "@glodvaka/domain";

export const cookedPike = {
  value: 30,
  id: "cooked-pike",
  category: "food",
  tier: 2,
  description:
    "Firm, savoury pike, best served hot after a cold riverside vigil.",
  name: "Pike",
  stackable: false,
  icon: { name: "fish", color: "#B5A46F" },
  consumable: {
    kind: "food",
    heals: 7,
  },
} satisfies ItemDefinition;
