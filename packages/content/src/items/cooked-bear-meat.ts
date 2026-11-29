import type { ItemDefinition } from "@runemark/domain";

export const cookedBearMeat = {
  id: "cooked-bear-meat",
  name: "Bear Meat",
  stackable: false,
  icon: { name: "meat", color: "#B88255" },
  consumable: {
    kind: "food",
    heals: 10,
  },
} satisfies ItemDefinition;
