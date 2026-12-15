import type { ItemDefinition } from "@glodvaka/domain";

export const porkAndMorelStew = {
  value: 190,
  id: "pork-and-morel-stew",
  category: "food",
  tier: 3,
  description:
    "Rich pork and earthy morels simmered slowly for those who have earned their rest.",
  name: "Pork And Morel Stew",
  stackable: false,
  icon: {
    name: "cooking-pot",
    color: "#C79562",
  },
  consumable: {
    kind: "food",
    heals: 22,
  },
} satisfies ItemDefinition;
