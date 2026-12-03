import type { MonsterDefinition } from "@glodvaka/domain";
import { currencyRange, fixedDrop } from "../common/loot/loot-builders";

export const mountainBandit = {
  id: "mountain-bandit",
  name: "Mountain Bandit",
  combat: {
    maxHitpoints: 39,
    attackType: "ranged",
    attackIntervalMs: 3500,
    maxHit: 10,
    accuracy: 0.7,
    defense: { melee: 50, ranged: 36, magic: -9 },
  },
  loot: {
    kind: "all",
    rewards: [
      fixedDrop("bones"),
      currencyRange(26, 52),
      {
        kind: "conditional",
        oneIn: 3,
        success: fixedDrop("coal"),
        failure: { kind: "nothing" },
      },
      {
        kind: "conditional",
        oneIn: 12,
        success: fixedDrop("iron-ingot"),
        failure: { kind: "nothing" },
      },
      {
        kind: "conditional",
        oneIn: 64,
        success: fixedDrop("steel-pickaxe"),
        failure: { kind: "nothing" },
      },
    ],
  },
} satisfies MonsterDefinition;
