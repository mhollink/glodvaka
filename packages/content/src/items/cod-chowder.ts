import type { ItemDefinition } from "@glodvaka/domain";

export const codChowder = {
  id: "cod-chowder",
  name: "Cod Chowder",
  stackable: false,
  icon: {
    name: "cooking-pot",
    color: "#C79562",
  },
  consumable: {
    kind: "food",
    heals: 19,
  },
} satisfies ItemDefinition;
