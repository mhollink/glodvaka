import type { ItemDefinition } from "@runemark/domain";

export const brassIngot = {
  id: "brass-ingot",
  name: "Brass Ingot",
  stackable: false,
  icon: {
    name: "ingot",
    color: "#D5AC70",
  },
} satisfies ItemDefinition;
