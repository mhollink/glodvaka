import type { ItemDefinition } from "@glodvaka/domain";

export const eldormGrandFeast = {
  value: 7_350,
  id: "eldorm-grand-feast",
  category: "food",
  tier: 8,
  description:
    "A feast worthy of the ember-lit halls, crowned by a rare Eldorm catch.",
  name: "Eldorm Grand Feast",
  stackable: false,
  icon: {
    name: "cooking-pot",
    color: "#C79562",
  },
  consumable: {
    kind: "food",
    heals: 52,
  },
} satisfies ItemDefinition;
