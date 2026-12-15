import type { ItemDefinition } from "@glodvaka/domain";

export const ironPlateCuirass = {
  value: 480,
  id: "iron-plate-cuirass",
  category: "armour",
  tier: 2,
  description:
    "A breastplate of shaped dark forged iron, fitted to stand between its wearer and the world. Its plain finish speaks of hard work, not noble titles.",
  name: "Iron Plate Cuirass",
  stackable: false,
  icon: { name: "plate-body", color: "#AAB8CA" },
  equipment: {
    kind: "wearable",
    slot: "chest",
    bonuses: {
      defense: { melee: 22, ranged: 17, magic: -9 },
    },
    requirements: [{ skillId: "defense", level: 15 }],
  },
} satisfies ItemDefinition;
