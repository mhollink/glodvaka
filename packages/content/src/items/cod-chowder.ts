import type { ItemDefinition } from "@glodvaka/domain";

export const codChowder = {
  value: 130,
  id: "cod-chowder",
  category: "food",
  tier: 3,
  description:
    "Chunks of cod in a thick, comforting chowder, best eaten out of the wind.",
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
