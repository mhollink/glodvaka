import type { ItemDefinition } from "@glodvaka/domain";

export const ashenKingsCuirass = {
  value: 150_000,
  id: "ashen-kings-cuirass",
  category: "armour",
  tier: 8,
  description:
    "Royal armour blackened by fire, still carrying the pride of a fallen throne.",
  name: "Ashen King’s Cuirass",
  stackable: false,
  icon: { name: "ashenking-armor", color: "#F28B45" },
  equipment: {
    kind: "wearable",
    slot: "chest",
    bonuses: { defense: { melee: 100, ranged: 80, magic: 5 } },
    requirements: [
      { skillId: "defense", level: 85 },
      { skillId: "constitution", level: 85 },
    ],
  },
} satisfies ItemDefinition;
