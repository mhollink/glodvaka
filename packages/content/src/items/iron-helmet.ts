import type { ItemDefinition } from "@runemark/domain";

export const ironHelmet = {
  id: "iron-helmet",
  name: "Iron Helmet",
  stackable: false,
  icon: { name: "helmet", color: "#AAB8CA" },
} satisfies ItemDefinition;
