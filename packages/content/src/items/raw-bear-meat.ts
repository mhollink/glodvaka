import type { ItemDefinition } from "@glodvaka/domain";

export const rawBearMeat = {
  value: 24,
  id: "raw-bear-meat",
  category: "raw-meat",
  tier: 2,
  description: "Heavy cuts of wild bear, best handled with a hunter's caution.",
  name: "Raw Bear Meat",
  stackable: false,
  icon: { name: "meat", color: "#A85F6A" },
} satisfies ItemDefinition;
