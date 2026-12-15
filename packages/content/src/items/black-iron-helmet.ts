import type { ItemDefinition } from "@glodvaka/domain";

export const blackIronHelmet = {
  value: 2_340,
  id: "black-iron-helmet",
  category: "armour",
  tier: 5,
  description:
    "A straightforward helmet of smoke-dark black iron, plain enough to trust in a hard fight. Soot-dark plates give it a grim and unyielding look.",
  name: "Black Iron Open Helm",
  stackable: false,
  icon: { name: "helm", color: "#4D515C" },
  equipment: {
    kind: "wearable",
    slot: "head",
    bonuses: {
      defense: { melee: 21, ranged: 14, magic: -5 },
    },
    requirements: [{ skillId: "defense", level: 50 }],
  },
} satisfies ItemDefinition;
