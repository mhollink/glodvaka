import type { ItemDefinition } from "@glodvaka/domain";

export const chanterelleSoup = {
  value: 23,
  id: "chanterelle-soup",
  category: "food",
  tier: 2,
  description:
    "Golden chanterelles steeped into a velvety soup with the scent of autumn woods.",
  name: "Chanterelle Soup",
  stackable: false,
  icon: {
    name: "cooking-pot",
    color: "#C79562",
  },
  consumable: {
    kind: "food",
    heals: 11,
  },
} satisfies ItemDefinition;
