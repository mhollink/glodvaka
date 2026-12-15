import type { ItemDefinition } from "@glodvaka/domain";

export const huldrasFeast = {
  value: 6_375,
  id: "huldras-feast",
  category: "food",
  tier: 7,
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
