import type { ItemDefinition } from "@glodvaka/domain";

export const huldrasFeast = {
  id: "huldras-feast",
  name: "Huldra's Feast",
  stackable: false,
  icon: {
    name: "cooking-pot",
    color: "#C79562",
  },
  consumable: {
    kind: "food",
    heals: 45,
  },
} satisfies ItemDefinition;
