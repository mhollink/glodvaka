import type { MonsterDefinition } from "@glodvaka/domain";
import { currencyRange, fixedDrop } from "../common/loot/loot-builders";

export const stoneGolem = {
  id: "stone-golem",
  name: "Stone Golem",
  combat: {
    maxHitpoints: 89,
    attackType: "melee",
    attackIntervalMs: 5000,
    maxHit: 16,
    accuracy: 0.79,
    defense: { melee: 96, ranged: 73, magic: -17 },
  },
  loot: {
    kind: "all",
    rewards: [
      currencyRange(47, 95),
      {
        kind: "conditional",
        oneIn: 64,
        success: fixedDrop("runic-core"),
        failure: { kind: "nothing" },
      },
      {
        kind: "conditional",
        oneIn: 16,
        success: fixedDrop("black-iron-ingot"),
        failure: { kind: "nothing" },
      },
    ],
  },
} satisfies MonsterDefinition;
