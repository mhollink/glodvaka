import type { ItemDefinition } from "@glodvaka/domain";

export const frostsilverHelmet = {
  value: 5_860,
  id: "frostsilver-helmet",
  category: "armour",
  tier: 6,
  description:
    "A straightforward helmet of ice-bright frostsilver, plain enough to trust in a hard fight. Frost-coloured metal recalls the stillness of northern snows.",
  name: "Frostsilver Open Helm",
  stackable: false,
  icon: { name: "helm", color: "#A8D9EE" },
  equipment: {
    kind: "wearable",
    slot: "head",
    bonuses: {
      defense: { melee: 26, ranged: 17, magic: 5 },
    },
    requirements: [{ skillId: "defense", level: 60 }],
  },
} satisfies ItemDefinition;
