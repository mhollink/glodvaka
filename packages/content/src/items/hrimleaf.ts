import type { ItemDefinition } from "@glodvaka/domain";

export const hrimleaf = {
  id: "hrimleaf",
  description:
    "A frost-touched herb whose leaves glitter even after the snow has melted.",
  name: "Hrimleaf",
  stackable: false,
  icon: { name: "leafy-green", color: "#92C6D9" },
} satisfies ItemDefinition;
