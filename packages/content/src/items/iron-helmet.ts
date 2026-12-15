import type { ItemDefinition } from "@glodvaka/domain";

export const ironHelmet = {
  value: 160,
  id: "iron-helmet",
  category: "armour",
  tier: 2,
  description:
    "A straightforward helmet of dark forged iron, plain enough to trust in a hard fight. Its plain finish speaks of hard work, not noble titles.",
  name: "Iron Open Helm",
  stackable: false,
  icon: { name: "helm", color: "#AAB8CA" },
  equipment: {
    kind: "wearable",
    slot: "head",
    bonuses: {
      defense: { melee: 8, ranged: 5, magic: -2 },
    },
    requirements: [{ skillId: "defense", level: 15 }],
  },
} satisfies ItemDefinition;
