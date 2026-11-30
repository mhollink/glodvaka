import type { ItemDefinition } from "@glodvaka/domain";

export const cookedPork = {
  id: "cooked-pork",
  name: "Pork",
  stackable: false,
  icon: { name: "meat", color: "#D49B88" },
  consumable: {
    kind: "food",
    heals: 8,
  },
} satisfies ItemDefinition;
