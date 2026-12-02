import type { MonsterDefinition } from "@glodvaka/domain";
import { currencyRange, fixedDrop } from "../common/loot/loot-builders";

export const mountainWolf = {
  id: "mountain-wolf",
  name: "Mountain Wolf",
  combat: {
    maxHitpoints: 22,
    attackType: "melee",
    attackIntervalMs: 3000,
    maxHit: 7,
    accuracy: 0.66,
    defense: { melee: 12, ranged: 8, magic: 4 },
  },
  loot: {
    kind: "all",
    rewards: [
      fixedDrop("bones"),
      fixedDrop("wolf-pelt"),
      currencyRange(16, 32),
      {
        kind: "conditional",
        oneIn: 5,
        success: fixedDrop("wolf-fang"),
        failure: { kind: "nothing" },
      },
    ],
  },
} satisfies MonsterDefinition;
