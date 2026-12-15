import type { ItemDefinition } from "@glodvaka/domain";

export const uncutEmerald = {
  value: 1_950,
  id: "uncut-emerald",
  category: "gem",
  tier: 5,
  description: "A green crystal bright as spring leaves after the first rain.",
  name: "Uncut Emerald",
  stackable: false,
  icon: { name: "uncut", color: "#56B889" },
} satisfies ItemDefinition;
