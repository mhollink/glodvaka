import type { ItemDefinition } from "@glodvaka/domain";

export const bread = {
  value: 12,
  id: "bread",
  category: "food",
  tier: 1,
  description:
    "A hearty, golden loaf. Simple comforts travel farther than grand promises.",
  name: "Bread",
  stackable: false,
  icon: { name: "bread", color: "#D6A269" },
  consumable: {
    kind: "food",
    heals: 7,
  },
} satisfies ItemDefinition;
