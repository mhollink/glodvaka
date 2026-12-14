import type { ItemDefinition } from "@glodvaka/domain";

export const bilberries = {
  value: 8,
  id: "bilberries",
  category: "berry",
  tier: 1,
  description:
    "Small woodland berries with a dark stain and a pleasantly sharp bite.",
  name: "Bilberries",
  stackable: false,
  icon: { name: "berries", color: "#8291D2" },
  consumable: {
    kind: "food",
    heals: 1,
  },
} satisfies ItemDefinition;
