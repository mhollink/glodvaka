import type { ItemDefinition } from "@glodvaka/domain";

export const rawChicken = {
  id: "raw-chicken",
  name: "Raw Chicken",
  stackable: false,
  icon: { name: "drumstick", color: "#E0A7A8" },
} satisfies ItemDefinition;
