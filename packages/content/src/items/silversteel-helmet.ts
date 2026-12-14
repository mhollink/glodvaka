import type { ItemDefinition } from "@glodvaka/domain";

export const silversteelHelmet = {
  value: 260,
  id: "silversteel-helmet",
  category: "armour",
  tier: 4,
  description:
    "A straightforward helmet of pale silversteel, plain enough to trust in a hard fight. The pale metal catches the smallest light in the darkest hall.",
  name: "Silversteel Open Helm",
  stackable: false,
  icon: { name: "helm", color: "#D3DCEB" },
  equipment: {
    kind: "wearable",
    slot: "head",
    bonuses: {
      defense: { melee: 15, ranged: 10, magic: 2 },
    },
    requirements: [{ skillId: "defense", level: 40 }],
  },
} satisfies ItemDefinition;
