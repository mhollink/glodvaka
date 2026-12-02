import type { ItemDefinition } from "@glodvaka/domain";

export const eldormGrandFeast = {
  id: "eldorm-grand-feast",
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
