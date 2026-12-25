import type { ItemDefinition } from "@glodvaka/domain";

export const silversteelArrow = {
  value: 22,
  id: "silversteel-arrow",
  category: "ammunition",
  tier: 4,
  description:
    "A feathered messenger, swift enough to settle an argument from a distance.",
  name: "Silversteel Arrow",
  stackable: true,
  icon: { name: "arrow", color: "#D3DCEB" },
} satisfies ItemDefinition;
