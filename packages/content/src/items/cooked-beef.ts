import type { ItemDefinition } from "@glodvaka/domain";

export const cookedBeef = {
  value: 12,
  id: "cooked-beef",
  category: "food",
  tier: 1,
  description: "Juicy roasted beef, a welcome reward after a long march.",
  name: "Beef",
  stackable: false,
  icon: { name: "meat", color: "#D1A06A" },
  consumable: {
    kind: "food",
    heals: 6,
  },
} satisfies ItemDefinition;
