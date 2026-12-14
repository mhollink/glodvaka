import type { ItemDefinition } from "@glodvaka/domain";

export const ashcapHunterStew = {
  value: 190,
  id: "ashcap-hunter-stew",
  category: "food",
  tier: 5,
  description:
    "A hunter's warming pot, where earthy ashcaps meet the spoils of the wild.",
  name: "Ashcap Hunter Stew",
  stackable: false,
  icon: {
    name: "cooking-pot",
    color: "#C79562",
  },
  consumable: {
    kind: "food",
    heals: 28,
  },
} satisfies ItemDefinition;
