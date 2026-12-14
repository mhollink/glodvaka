import type { ItemDefinition } from "@glodvaka/domain";

export const cloudberries = {
  value: 15,
  id: "cloudberries",
  category: "berry",
  tier: 2,
  description:
    "Amber berries from cold open ground, holding a surprising taste of summer.",
  name: "Cloudberries",
  stackable: false,
  icon: { name: "berries", color: "#E7A449" },
} satisfies ItemDefinition;
