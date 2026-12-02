import type { ItemDefinition } from "@glodvaka/domain";

export const halibutFeast = {
  id: "halibut-feast",
  name: "Halibut Feast",
  stackable: false,
  icon: {
    name: "cooking-pot",
    color: "#C79562",
  },
  consumable: {
    kind: "food",
    heals: 32,
  },
} satisfies ItemDefinition;
