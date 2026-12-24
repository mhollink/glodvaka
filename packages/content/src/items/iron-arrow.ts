import type { ItemDefinition } from "@glodvaka/domain";

export const ironArrow = {
  value: 10,
  id: "iron-arrow",
  category: "ammunition",
  tier: 2,
  description:
    "A feathered messenger, swift enough to settle an argument from a distance.",
  name: "Iron Arrow",
  stackable: true,
  icon: { name: "arrow", color: "#AAB8CA" },
} satisfies ItemDefinition;
