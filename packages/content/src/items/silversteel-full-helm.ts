import type { ItemDefinition } from "@glodvaka/domain";

export const silversteelFullHelm = {
  value: 1_410,
  id: "silversteel-full-helm",
  category: "armour",
  tier: 4,
  description:
    "A closed helm of pale silversteel, turning the world into a narrow view beyond its visor. The pale metal catches the smallest light in the darkest hall.",
  name: "Silversteel Full Helm",
  stackable: false,
  icon: { name: "full-helm", color: "#D3DCEB" },
  equipment: {
    kind: "wearable",
    slot: "head",
    bonuses: {
      defense: { melee: 23, ranged: 17, magic: -3 },
    },
    requirements: [{ skillId: "defense", level: 40 }],
  },
} satisfies ItemDefinition;
