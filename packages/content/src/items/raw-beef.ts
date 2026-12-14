import type { ItemDefinition } from "@glodvaka/domain";

export const rawBeef = {
  value: 8,
  id: "raw-beef",
  category: "raw-meat",
  tier: 1,
  description: "Fresh, marbled beef waiting for the hearth's steady heat.",
  name: "Raw Beef",
  stackable: false,
  icon: { name: "meat", color: "#D17C7C" },
} satisfies ItemDefinition;
