import type { ItemDefinition } from "@glodvaka/domain";

export const frostsilverFullHelm = {
  value: 8_790,
  id: "frostsilver-full-helm",
  category: "armour",
  tier: 6,
  description:
    "A closed helm of ice-bright frostsilver, turning the world into a narrow view beyond its visor. Frost-coloured metal recalls the stillness of northern snows.",
  name: "Frostsilver Full Helm",
  stackable: false,
  icon: { name: "full-helm", color: "#A8D9EE" },
  equipment: {
    kind: "wearable",
    slot: "head",
    bonuses: {
      defense: { melee: 39, ranged: 29, magic: -4 },
    },
    requirements: [{ skillId: "defense", level: 60 }],
  },
} satisfies ItemDefinition;
