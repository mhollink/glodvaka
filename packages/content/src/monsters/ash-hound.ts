import type { MonsterDefinition } from "@glodvaka/domain";
import { currencyRange, fixedDrop } from "../common/loot/loot-builders";

export const ashHound = {
  id: "ash-hound",
  name: "Ash Hound",
  combat: {
    maxHitpoints: 66,
    attackType: "melee",
    attackIntervalMs: 3000,
    maxHit: 16,
    accuracy: 0.78,
    defense: { melee: 16, ranged: 11, magic: 6 },
  },
  loot: {
    kind: "all",
    rewards: [
      fixedDrop("bones"),
      currencyRange(45, 90),
      {
        kind: "conditional",
        oneIn: 5,
        success: fixedDrop("ashcap"),
        failure: { kind: "nothing" },
      },
    ],
  },
} satisfies MonsterDefinition;
