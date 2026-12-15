import type { ItemDefinition } from "@glodvaka/domain";

export const hunterStew = {
  value: 140,
  id: "hunter-stew",
  category: "food",
  tier: 2,
  description:
    "A thick stew made from the day's hunt, best shared around a smoky hearth.",
  name: "Hunter Stew",
  stackable: false,
  icon: {
    name: "cooking-pot",
    color: "#C79562",
  },
  consumable: {
    kind: "food",
    heals: 20,
  },
} satisfies ItemDefinition;
