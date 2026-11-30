import type { ItemDefinition } from "@glodvaka/domain";

export const flour = {
  id: "flour",
  name: "Flour",
  stackable: false,
  icon: { name: "flour", color: "#E6DCC1" },
} satisfies ItemDefinition;
