import type { ItemDefinition } from "@glodvaka/domain";

export const steelIngot = {
  id: "steel-ingot",
  name: "Steel Ingot",
  stackable: false,
  icon: { name: "ingot", color: "#8997A6" },
} satisfies ItemDefinition;
