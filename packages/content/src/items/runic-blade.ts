import type { ItemDefinition } from "@glodvaka/domain";

export const runicBlade = {
  value: 20_000,
  id: "runic-blade",
  category: "weapon",
  tier: 6,
  description:
    "A blade etched with old runes, each mark a promise its maker no longer explains.",
  name: "Runic Blade",
  stackable: false,
  icon: { name: "runic-blade", color: "#A995C2" },
  equipment: {
    kind: "weapon",
    slot: "main-hand",
    hands: 1,
    attackType: "melee",
    attackIntervalMs: 3000,
    bonuses: { maxHit: 38, accuracy: 0.12 },
    requirements: [{ skillId: "attack", level: 70 }],
  },
} satisfies ItemDefinition;
