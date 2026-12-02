import type { MonsterDefinition } from "@glodvaka/domain";
import { currencyRange, fixedDrop } from "../common/loot/loot-builders";

export const runeGuardian = {
  id: "rune-guardian",
  name: "Rune Guardian",
  combat: {
    maxHitpoints: 123,
    attackType: "magic",
    attackIntervalMs: 5000,
    maxHit: 24,
    accuracy: 0.9,
    defense: { melee: 119, ranged: 91, magic: -21 },
  },
  loot: {
    kind: "all",
    rewards: [
      currencyRange(75, 150),
      {
        kind: "conditional",
        oneIn: 512,
        success: fixedDrop("runic-blade"),
        failure: { kind: "nothing" },
      },
      {
        kind: "conditional",
        oneIn: 32,
        success: fixedDrop("runic-core"),
        failure: { kind: "nothing" },
      },
      {
        kind: "conditional",
        oneIn: 3,
        success: fixedDrop("rune-fragment"),
        failure: { kind: "nothing" },
      },
    ],
  },
} satisfies MonsterDefinition;
