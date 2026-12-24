import type { ItemDefinition } from "@glodvaka/domain";

export const steelArrow = {
  value: 17,
  id: "steel-arrow",
  category: "ammunition",
  tier: 3,
  description:
    "A feathered messenger, swift enough to settle an argument from a distance.",
  name: "Steel Arrow",
  stackable: true,
  icon: { name: "arrow", color: "#8997A6" },
} satisfies ItemDefinition;
