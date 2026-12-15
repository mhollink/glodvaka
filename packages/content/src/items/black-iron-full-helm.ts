import type { ItemDefinition } from "@glodvaka/domain";

export const blackIronFullHelm = {
  value: 3_510,
  id: "black-iron-full-helm",
  category: "armour",
  tier: 5,
  description:
    "A closed helm of smoke-dark black iron, turning the world into a narrow view beyond its visor. Soot-dark plates give it a grim and unyielding look.",
  name: "Black Iron Full Helm",
  stackable: false,
  icon: { name: "full-helm", color: "#4D515C" },
  equipment: {
    kind: "wearable",
    slot: "head",
    bonuses: {
      defense: { melee: 32, ranged: 24, magic: -13 },
    },
    requirements: [{ skillId: "defense", level: 50 }],
  },
} satisfies ItemDefinition;
