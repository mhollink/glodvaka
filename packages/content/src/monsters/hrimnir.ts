import type { MonsterDefinition } from "@glodvaka/domain";
import { currencyRange, fixedDrop } from "../common/loot/loot-builders";

export const hrimnir = {
  id: "hrimnir",
  name: "Hrímnir, the Eternal Frost",
  combat: {
    maxHitpoints: 577,
    attackType: "magic",
    attackIntervalMs: 5000,
    maxHit: 43,
    accuracy: 0.95,
    defense: { melee: 70, ranged: 80, magic: 40 },
  },
  loot: {
    kind: "all",
    rewards: [
      currencyRange(222, 444),
      fixedDrop("rune-fragment", 3),
      {
        kind: "conditional",
        oneIn: 128,
        success: fixedDrop("heart-of-winter"),
        failure: { kind: "nothing" },
      },
      {
        kind: "conditional",
        oneIn: 96,
        success: fixedDrop("frostbound-great-shield"),
        failure: { kind: "nothing" },
      },
      {
        kind: "conditional",
        oneIn: 2,
        success: fixedDrop("frostsilver-ingot"),
        failure: { kind: "nothing" },
      },
      {
        kind: "conditional",
        oneIn: 12,
        success: fixedDrop("uncut-hrimstone"),
        failure: { kind: "nothing" },
      },
    ],
  },
} satisfies MonsterDefinition;
