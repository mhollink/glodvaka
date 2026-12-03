import type { MonsterDefinition } from "@glodvaka/domain";
import { currencyRange, fixedDrop } from "../common/loot/loot-builders";

export const grjotarr = {
  id: "grjotarr",
  name: "Grjótarr, the Mountain King",
  combat: {
    maxHitpoints: 478,
    attackType: "melee",
    attackIntervalMs: 5000,
    maxHit: 35,
    accuracy: 0.9,
    defense: { melee: 90, ranged: 65, magic: 20 },
  },
  loot: {
    kind: "all",
    rewards: [
      currencyRange(175, 350),
      fixedDrop("rune-fragment", 3),
      {
        kind: "conditional",
        oneIn: 128,
        success: fixedDrop("mountain-kings-great-battleaxe"),
        failure: { kind: "nothing" },
      },
      {
        kind: "conditional",
        oneIn: 64,
        success: fixedDrop("stoneheart-ring"),
        failure: { kind: "nothing" },
      },
      {
        kind: "conditional",
        oneIn: 2,
        success: fixedDrop("black-iron-ingot"),
        failure: { kind: "nothing" },
      },
      {
        kind: "conditional",
        oneIn: 4,
        success: {
          kind: "weighted",
          entries: [
            { weight: 8, reward: fixedDrop("uncut-ruby", 3) },
            { weight: 8, reward: fixedDrop("uncut-emerald", 3) },
            { weight: 12, reward: fixedDrop("uncut-amethyst", 1) },
          ],
        },
        failure: { kind: "nothing" },
      },
    ],
  },
} satisfies MonsterDefinition;
