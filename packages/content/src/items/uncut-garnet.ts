import type { ItemDefinition } from "@glodvaka/domain";

export const uncutGarnet = {
  value: 50,
  id: "uncut-garnet",
  category: "gem",
  tier: 1,
  description:
    "A rough red gem that catches firelight like the last glow of sunset.",
  name: "Uncut Garnet",
  stackable: false,
  icon: { name: "uncut", color: "#A54C62" },
} satisfies ItemDefinition;
