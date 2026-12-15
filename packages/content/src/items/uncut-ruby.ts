import type { ItemDefinition } from "@glodvaka/domain";

export const uncutRuby = {
  value: 780,
  id: "uncut-ruby",
  category: "gem",
  tier: 4,
  description:
    "A crimson crystal with a fierce, unmistakable spark beneath its rough edges.",
  name: "Uncut Ruby",
  stackable: false,
  icon: { name: "uncut", color: "#E47880" },
} satisfies ItemDefinition;
