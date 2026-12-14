import type { ItemDefinition } from "@glodvaka/domain";

export const halibutFeast = {
  value: 120,
  id: "halibut-feast",
  category: "food",
  tier: 5,
  description:
    "A generous halibut meal made for crowded tables and stories after sundown.",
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
