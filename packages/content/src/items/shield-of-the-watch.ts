import type { ItemDefinition } from "@glodvaka/domain";

export const shieldOfTheWatch = {
  value: 1_175,
  id: "shield-of-the-watch",
  category: "jewellery",
  tier: 2,
  description:
    "Bestowed upon those whose service has brought peace to the roads, the coast and the mountain passes.",
  name: "Shield of the Watch",
  stackable: false,
  icon: { name: "sword", color: "#D3DCEB" },
  equipment: {
    kind: "wearable",
    slot: "ring",
    bonuses: { defense: { melee: 8, ranged: 10, magic: 2 } },
  },
} satisfies ItemDefinition;
