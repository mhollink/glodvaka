import type { ItemDefinition } from "@glodvaka/domain";

export const blackIronBoots = {
  value: 1_755,
  id: "black-iron-boots",
  category: "armour",
  tier: 5,
  description:
    "Heavy boots trimmed with smoke-dark black iron, ready for miles of stone and mud. Soot-dark plates give it a grim and unyielding look.",
  name: "Black Iron Boots",
  stackable: false,
  icon: { name: "boots", color: "#4D515C" },
  equipment: {
    kind: "wearable",
    slot: "boots",
    bonuses: {
      defense: { melee: 11, ranged: 8, magic: -3 },
    },
    requirements: [{ skillId: "defense", level: 50 }],
  },
} satisfies ItemDefinition;
