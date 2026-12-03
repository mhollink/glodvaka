import type { ItemDefinition } from "@glodvaka/domain";

export const hunterStew = {
  id: "hunter-stew",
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
