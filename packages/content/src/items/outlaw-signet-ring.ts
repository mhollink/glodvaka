import type { ItemDefinition } from "@glodvaka/domain";

export const outlawSignetRing = {
  value: 250,
  id: "outlaw-signet-ring",
  category: "jewellery",
  description:
    "A stolen-looking signet with its crest worn nearly beyond recognition.",
  name: "Outlaw Signet Ring",
  stackable: false,
  icon: { name: "ring", color: "#D6BD76" },
  equipment: {
    kind: "wearable",
    slot: "ring",
    bonuses: {
      accuracy: 0.1,
      defense: {
        melee: 2,
        ranged: 2,
        magic: 0,
      },
    },
  },
} satisfies ItemDefinition;
