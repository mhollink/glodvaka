import type { ItemDefinition } from "@glodvaka/domain";

export const rawBearMeat = {
  id: "raw-bear-meat",
  description: "Heavy cuts of wild bear, best handled with a hunter's caution.",
  name: "Raw Bear Meat",
  stackable: false,
  icon: { name: "meat", color: "#A85F6A" },
} satisfies ItemDefinition;
