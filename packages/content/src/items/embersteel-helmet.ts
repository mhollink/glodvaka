import type { ItemDefinition } from "@glodvaka/domain";

export const embersteelHelmet = {
  value: 14_640,
  id: "embersteel-helmet",
  category: "armour",
  tier: 7,
  description:
    "A straightforward helmet of ember-red embersteel, plain enough to trust in a hard fight. The dark red sheen recalls coals buried beneath ash.",
  name: "Embersteel Open Helm",
  stackable: false,
  icon: { name: "helm", color: "#D85D39" },
  equipment: {
    kind: "wearable",
    slot: "head",
    bonuses: {
      defense: { melee: 34, ranged: 23, magic: -9 },
    },
    requirements: [{ skillId: "defense", level: 75 }],
  },
} satisfies ItemDefinition;
