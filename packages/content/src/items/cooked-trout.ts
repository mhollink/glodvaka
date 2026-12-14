import type { ItemDefinition } from "@glodvaka/domain";

export const cookedTrout = {
  value: 48,
  id: "cooked-trout",
  category: "food",
  tier: 2,
  description: "A golden pan-cooked trout with the fresh taste of clear water.",
  name: "Trout",
  stackable: false,
  icon: {
    name: "fish",
    color: "#C69D76",
  },
  consumable: {
    kind: "food",
    heals: 9,
  },
} satisfies ItemDefinition;
