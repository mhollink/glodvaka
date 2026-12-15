import type { ItemDefinition } from "@glodvaka/domain";

export const infernalCuirass = {
  value: 60_000,
  id: "infernal-cuirass",
  category: "armour",
  tier: 7,
  description:
    "A formidable breastplate darkened by heat, its seams glowing like buried coals.",
  name: "Infernal Cuirass",
  stackable: false,
  icon: { name: "plate-body", color: "#D85D39" },
  equipment: {
    kind: "wearable",
    slot: "chest",
    bonuses: { defense: { melee: 80, ranged: 66, magic: 8 } },
    requirements: [{ skillId: "defense", level: 75 }],
  },
} satisfies ItemDefinition;
