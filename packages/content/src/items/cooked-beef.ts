import type { ItemDefinition } from "@runemark/domain";

export const cookedBeef = {
  id: "cooked-beef",
  name: "Beef",
  stackable: false,
  icon: { name: "meat", color: "#D1A06A" },
  consumable: {
    kind: "food",
    heals: 6,
  },
} satisfies ItemDefinition;
