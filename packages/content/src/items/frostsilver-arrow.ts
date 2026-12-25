import type { ItemDefinition } from "@glodvaka/domain";

export const frostsilverArrow = {
  value: 40,
  id: "frostsilver-arrow",
  category: "ammunition",
  tier: 6,
  description:
    "A feathered messenger, swift enough to settle an argument from a distance.",
  name: "Frostsilver Arrow",
  stackable: true,
  icon: { name: "arrow", color: "#A8D9EE" },
} satisfies ItemDefinition;
