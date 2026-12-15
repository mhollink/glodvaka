import type { ItemDefinition } from "@glodvaka/domain";

export const hrimleaf = {
  value: 1_220,
  id: "hrimleaf",
  category: "herb",
  tier: 7,
  description:
    "A frost-touched herb whose leaves glitter even after the snow has melted.",
  name: "Hrimleaf",
  stackable: false,
  icon: { name: "leafy-green", color: "#92C6D9" },
} satisfies ItemDefinition;
