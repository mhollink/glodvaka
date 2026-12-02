import type { MonsterDefinition } from "@glodvaka/domain";
import { currencyRange, fixedDrop } from "../common/loot/loot-builders";

export const snowBear = {
  id: "snow-bear",
  name: "Snow Bear",
  combat: {
    maxHitpoints: 56,
    attackType: "melee",
    attackIntervalMs: 3000,
    maxHit: 12,
    accuracy: 0.74,
    defense: { melee: 15, ranged: 10, magic: 5 },
  },
  loot: {
    kind: "all",
    rewards: [
      fixedDrop("bones"),
      fixedDrop("raw-bear-meat", 3),
      fixedDrop("bear-pelt"),
      currencyRange(35, 70),
      {
        kind: "conditional",
        oneIn: 8,
        success: fixedDrop("bear-claw"),
        failure: { kind: "nothing" },
      },
    ],
  },
} satisfies MonsterDefinition;
