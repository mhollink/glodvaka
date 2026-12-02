import type { ItemDefinition } from "@glodvaka/domain";

export const silversteelIngot = {
  id: "silversteel-ingot",
  name: "Silversteel Ingot",
  stackable: false,
  icon: { name: "ingot", color: "#D3DCEB" },
} satisfies ItemDefinition;
