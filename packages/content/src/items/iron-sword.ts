import type { ItemDefinition } from "@runemark/domain";

export const ironSword = {
  id: "iron-sword",
  name: "Iron Sword",
  stackable: false,
  icon: { name: "sword", color: "#AAB8CA" },
} satisfies ItemDefinition;
