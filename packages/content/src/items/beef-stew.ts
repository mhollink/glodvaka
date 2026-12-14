import type { ItemDefinition } from "@glodvaka/domain";

export const beefStew = {
  value: 28,
  id: "beef-stew",
  category: "food",
  tier: 2,
  description:
    "Tender beef simmered into a rich broth, fit for weary travellers after dusk.",
  name: "Beef Stew",
  stackable: false,
  icon: {
    name: "cooking-pot",
    color: "#C79562",
  },
  consumable: {
    kind: "food",
    heals: 16,
  },
} satisfies ItemDefinition;
