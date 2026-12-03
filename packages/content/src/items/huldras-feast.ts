import type { ItemDefinition } from "@glodvaka/domain";

export const huldrasFeast = {
  id: "huldras-feast",
  description:
    "An otherworldly woodland banquet, fragrant with secrets from beneath the trees.",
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
