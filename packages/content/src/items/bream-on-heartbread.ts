import type { ItemDefinition } from "@glodvaka/domain";

export const breamOnHeartbread = {
  value: 55,
  id: "bream-on-hearthbread",
  category: "food",
  tier: 1,
  description:
    "A rustic meal of freshly cooked bream, hearty bread and wild elderberries. " +
    "A Goldvale favourite among fishermen and weary travellers.",
  name: "Bream on Hearthbread",
  stackable: false,
  icon: {
    name: "cooking-pot",
    color: "#C79562",
  },
  consumable: {
    kind: "food",
    heals: 10,
  },
} satisfies ItemDefinition;
