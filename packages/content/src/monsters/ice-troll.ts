import type { MonsterDefinition } from "@glodvaka/domain";
import { currencyRange, fixedDrop } from "../common/loot/loot-builders";

export const iceTroll = {
  id: "ice-troll",
  name: "Ice Troll",
  combat: {
    maxHitpoints: 79,
    attackType: "melee",
    attackIntervalMs: 4500,
    maxHit: 15,
    accuracy: 0.77,
    defense: { melee: 64, ranged: 38, magic: 0 },
  },
  loot: {
    kind: "all",
    rewards: [
      fixedDrop("bones"),
      fixedDrop("troll-hide"),
      currencyRange(42, 85),
      {
        kind: "conditional",
        oneIn: 6,
        success: fixedDrop("frostsilver-ore"),
        failure: { kind: "nothing" },
      },
      {
        kind: "conditional",
        oneIn: 128,
        success: fixedDrop("frostsilver-pickaxe"),
        failure: { kind: "nothing" },
      },
    ],
  },
} satisfies MonsterDefinition;
