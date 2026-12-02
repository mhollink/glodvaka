import type { ItemDefinition } from "@glodvaka/domain";

export const frostsilverIngot = {
  id: "frostsilver-ingot",
  name: "Frostsilver Ingot",
  stackable: false,
  icon: { name: "ingot", color: "#A8D9EE" },
} satisfies ItemDefinition;
