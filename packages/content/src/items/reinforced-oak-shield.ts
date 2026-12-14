import type { ItemDefinition } from "@glodvaka/domain";

export const reinforcedOakShield = {
  value: 110,
  id: "reinforced-oak-shield",
  category: "shield",
  tier: 2,
  description:
    "Bound and reinforced oak, built to hold firm beneath repeated blows.",
  name: "Reinforced Oak Shield",
  stackable: false,
  icon: { name: "shield", color: "#BF976B" },
  equipment: {
    kind: "wearable",
    slot: "off-hand",
    bonuses: {
      defense: { melee: 12, ranged: 14, magic: -1 },
    },
  },
} satisfies ItemDefinition;
