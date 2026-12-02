import type { ItemDefinition } from "@glodvaka/domain";

export const ironIngot = {
  id: "iron-ingot",
  name: "Iron Ingot",
  stackable: false,
  icon: { name: "ingot", color: "#AAB8CA" },
} satisfies ItemDefinition;
