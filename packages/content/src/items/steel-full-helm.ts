import type { ItemDefinition } from "@glodvaka/domain";

export const steelFullHelm = {
  value: 570,
  id: "steel-full-helm",
  category: "armour",
  tier: 3,
  description:
    "A closed helm of well-tempered steel, turning the world into a narrow view beyond its visor. The fitted metal shines beneath the scars of hard use.",
  name: "Steel Full Helm",
  stackable: false,
  icon: { name: "full-helm", color: "#8997A6" },
  equipment: {
    kind: "wearable",
    slot: "head",
    bonuses: {
      defense: { melee: 18, ranged: 14, magic: -8 },
    },
    requirements: [{ skillId: "defense", level: 30 }],
  },
} satisfies ItemDefinition;
