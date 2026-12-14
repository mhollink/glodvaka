import type { ItemDefinition } from "@glodvaka/domain";

export const rawTrout = {
  value: 32,
  id: "raw-trout",
  category: "raw-fish",
  tier: 2,
  description: "A speckled river trout, swift even in the coldest streams.",
  name: "Raw Trout",
  stackable: false,
  icon: { name: "fish", color: "#91A99B" },
} satisfies ItemDefinition;
