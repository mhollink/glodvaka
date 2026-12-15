import type { ItemDefinition } from "@glodvaka/domain";

export const uncutAmethyst = {
  value: 4_880,
  id: "uncut-amethyst",
  category: "gem",
  tier: 6,
  description:
    "A violet stone with deep, cloudy facets like dusk trapped in crystal.",
  name: "Uncut Amethyst",
  stackable: false,
  icon: { name: "uncut", color: "#A787D7" },
} satisfies ItemDefinition;
