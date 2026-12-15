import type { ItemDefinition } from "@glodvaka/domain";

export const iskarrFeast = {
  value: 2_425,
  id: "iskarr-feast",
  category: "food",
  tier: 6,
  description:
    "A rare northern catch prepared with care, served hot against the encroaching frost.",
  name: "Iskarr Feast",
  stackable: false,
  icon: {
    name: "cooking-pot",
    color: "#C79562",
  },
  consumable: {
    kind: "food",
    heals: 38,
  },
} satisfies ItemDefinition;
