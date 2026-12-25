import type { ItemDefinition } from "@glodvaka/domain";

export const brassArrow = {
  value: 5,
  id: "arrow",
  category: "ammunition",
  tier: 1,
  description:
    "A feathered messenger, swift enough to settle an argument from a distance.",
  name: "Brass Arrow",
  stackable: true,
  icon: { name: "arrow", color: "#C2AD89" },
} satisfies ItemDefinition;
