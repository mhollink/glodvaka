import type { ItemDefinition } from "@glodvaka/domain";

export const embersteelFullHelm = {
  value: 21_960,
  id: "embersteel-full-helm",
  category: "armour",
  tier: 7,
  description:
    "A closed helm of ember-red embersteel, turning the world into a narrow view beyond its visor. The dark red sheen recalls coals buried beneath ash.",
  name: "Embersteel Full Helm",
  stackable: false,
  icon: { name: "full-helm", color: "#D85D39" },
  equipment: {
    kind: "wearable",
    slot: "head",
    bonuses: {
      defense: { melee: 51, ranged: 38, magic: -21 },
    },
    requirements: [{ skillId: "defense", level: 75 }],
  },
} satisfies ItemDefinition;
