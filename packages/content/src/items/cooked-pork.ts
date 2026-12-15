import type { ItemDefinition } from "@glodvaka/domain";

export const cookedPork = {
  value: 38,
  id: "cooked-pork",
  category: "food",
  tier: 2,
  description: "Juicy pork roasted until the edges turn brown and fragrant.",
  name: "Pork",
  stackable: false,
  icon: { name: "meat", color: "#D49B88" },
  consumable: {
    kind: "food",
    heals: 8,
  },
} satisfies ItemDefinition;
