import type { ItemDefinition } from "@glodvaka/domain";

export const blackIronPlateGreaves = {
  value: 5_265,
  id: "black-iron-plate-greaves",
  category: "armour",
  tier: 5,
  description:
    "Shaped greaves of smoke-dark black iron, guarding each step across unfriendly ground. Soot-dark plates give it a grim and unyielding look.",
  name: "Black Iron Plate Greaves",
  stackable: false,
  icon: { name: "mail-legs", color: "#4D515C" },
  equipment: {
    kind: "wearable",
    slot: "legs",
    bonuses: {
      defense: { melee: 39, ranged: 32, magic: -18 },
    },
    requirements: [{ skillId: "defense", level: 50 }],
  },
} satisfies ItemDefinition;
