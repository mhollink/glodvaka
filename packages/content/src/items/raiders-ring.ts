import type { ItemDefinition } from "@glodvaka/domain";

export const raidersRing = {
  id: "raiders-ring",
  name: "Raider’s Ring",
  stackable: false,
  icon: { name: "ring", color: "#B5A06D" },
  equipment: {
    kind: "wearable",
    slot: "ring",
    bonuses: { defense: { melee: 4, ranged: 8, magic: 0 }, accuracy: 0.08 },
    requirements: [{ skillId: "defense", level: 25 }],
  },
} satisfies ItemDefinition;
