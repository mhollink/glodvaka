import type { ItemDefinition } from "@runemark/domain";

export const oakShield = {
  id: "oak-shield",
  name: "Oak Shield",
  stackable: false,
  icon: { name: "shield", color: "#AD8257" },
  equipment: {
    kind: "wearable",
    slot: "off-hand",
    bonuses: {
      defense: {
        melee: 7,
        ranged: 9,
        magic: 0,
      },
    },
  },
} satisfies ItemDefinition;
