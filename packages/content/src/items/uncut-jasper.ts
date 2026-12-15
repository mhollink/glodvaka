import type { ItemDefinition } from "@glodvaka/domain";

export const uncutJasper = {
  value: 125,
  id: "uncut-jasper",
  category: "gem",
  tier: 2,
  description:
    "A banded stone, earthy and warm, with patterns like distant hills.",
  name: "Uncut Jasper",
  stackable: false,
  icon: { name: "uncut", color: "#C28C57" },
} satisfies ItemDefinition;
