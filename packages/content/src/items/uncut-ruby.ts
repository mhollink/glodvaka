import type { ItemDefinition } from "@glodvaka/domain";

export const uncutRuby = {
  id: "uncut-ruby",
  description:
    "A crimson crystal with a fierce, unmistakable spark beneath its rough edges.",
  name: "Uncut Ruby",
  stackable: false,
  icon: { name: "uncut", color: "#E47880" },
} satisfies ItemDefinition;
