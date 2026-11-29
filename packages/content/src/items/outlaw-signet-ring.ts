import type { ItemDefinition } from "@runemark/domain";

export const outlawSignetRing = {
  id: "outlaw-signet-ring",
  name: "Outlaw Signet Ring",
  stackable: false,
  icon: { name: "ring", color: "#D6BD76" },
  equipment: {
    kind: "wearable",
    slot: "ring",
    bonuses: {
      accuracy: 0.10,
      defense: {
        melee: 2,
        ranged: 2,
        magic: 0,
      },
    },
  },
} satisfies ItemDefinition;
