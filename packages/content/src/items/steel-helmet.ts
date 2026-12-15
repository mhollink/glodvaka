import type { ItemDefinition } from "@glodvaka/domain";

export const steelHelmet = {
  value: 380,
  id: "steel-helmet",
  category: "armour",
  tier: 3,
  description:
    "A straightforward helmet of well-tempered steel, plain enough to trust in a hard fight. The fitted metal shines beneath the scars of hard use.",
  name: "Steel Open Helm",
  stackable: false,
  icon: { name: "helm", color: "#8997A6" },
  equipment: {
    kind: "wearable",
    slot: "head",
    bonuses: {
      defense: { melee: 12, ranged: 8, magic: -3 },
    },
    requirements: [{ skillId: "defense", level: 30 }],
  },
} satisfies ItemDefinition;
