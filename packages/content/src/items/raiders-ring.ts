import type { ItemDefinition } from "@glodvaka/domain";

export const raidersRing = {
  value: 1_500,
  id: "raiders-ring",
  category: "jewellery",
  description:
    "A rough ring taken from a raider, marked by salt, steel, and hard bargains.",
  name: "Raider’s Ring",
  stackable: false,
  icon: { name: "ring", color: "#B5A06D" },
  equipment: {
    kind: "wearable",
    slot: "ring",
    bonuses: { defense: { melee: 4, ranged: 8, magic: 0 }, accuracy: 0.08 },
  },
} satisfies ItemDefinition;
