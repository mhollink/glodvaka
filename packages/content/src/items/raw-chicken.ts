import type { ItemDefinition } from "@glodvaka/domain";

export const rawChicken = {
  value: 5,
  id: "raw-chicken",
  category: "raw-meat",
  tier: 1,
  description: "A freshly dressed chicken, simple fare for a patient cook.",
  name: "Raw Chicken",
  stackable: false,
  icon: { name: "drumstick", color: "#E0A7A8" },
} satisfies ItemDefinition;
