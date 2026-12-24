import type { ItemDefinition } from "@glodvaka/domain";

export const embersteelArrow = {
  value: 45,
  id: "embersteel-arrow",
  category: "ammunition",
  tier: 6,
  description:
    "A feathered messenger, swift enough to settle an argument from a distance.",
  name: "Embersteel Arrow",
  stackable: true,
  icon: { name: "arrow", color: "#D85D39" },
} satisfies ItemDefinition;
