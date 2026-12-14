import type { ItemDefinition } from "@glodvaka/domain";

export const ironFullHelm = {
  value: 108,
  id: "iron-full-helm",
  category: "armour",
  tier: 2,
  description:
    "A closed helm of dark forged iron, turning the world into a narrow view beyond its visor. Its plain finish speaks of hard work, not noble titles.",
  name: "Iron Full Helm",
  stackable: false,
  icon: { name: "full-helm", color: "#AAB8CA" },
  equipment: {
    kind: "wearable",
    slot: "head",
    bonuses: {
      defense: { melee: 12, ranged: 9, magic: -5 },
    },
    requirements: [{ skillId: "defense", level: 15 }],
  },
} satisfies ItemDefinition;
