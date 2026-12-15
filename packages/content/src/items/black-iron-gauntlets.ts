import type { ItemDefinition } from "@glodvaka/domain";

export const blackIronGauntlets = {
  value: 1_755,
  id: "black-iron-gauntlets",
  category: "armour",
  tier: 5,
  description:
    "Articulated gauntlets of smoke-dark black iron, fitted for a firm grip when courage wavers. Soot-dark plates give it a grim and unyielding look.",
  name: "Black Iron Gauntlets",
  stackable: false,
  icon: { name: "gloves", color: "#4D515C" },
  equipment: {
    kind: "wearable",
    slot: "gloves",
    bonuses: {
      defense: { melee: 11, ranged: 7, magic: -3 },
    },
    requirements: [{ skillId: "defense", level: 50 }],
  },
} satisfies ItemDefinition;
