import type { ItemDefinition } from "@glodvaka/domain";

export const cookedBearMeat = {
  value: 60,
  id: "cooked-bear-meat",
  category: "food",
  tier: 2,
  description:
    "Roasted bear meat, rich and smoky enough to warm a freezing camp.",
  name: "Bear Meat",
  stackable: false,
  icon: { name: "meat", color: "#B88255" },
  consumable: {
    kind: "food",
    heals: 10,
  },
} satisfies ItemDefinition;
