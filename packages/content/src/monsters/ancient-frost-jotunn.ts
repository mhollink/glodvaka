import type { MonsterDefinition } from "@glodvaka/domain";
import { currencyRange, fixedDrop } from "../common/loot/loot-builders";

export const ancientFrostJotunn = {
  id: "ancient-frost-jotunn",
  name: "Ancient Frost Jötunn",
  combat: {
    maxHitpoints: 111,
    attackType: "magic",
    attackIntervalMs: 5000,
    maxHit: 23,
    accuracy: 0.88,
    defense: { melee: 101, ranged: 68, magic: 34 },
  },
  loot: {
    kind: "all",
    rewards: [
      fixedDrop("bones"),
      currencyRange(70, 140),
      {
        kind: "conditional",
        oneIn: 384,
        success: fixedDrop("jotunn-battleaxe"),
        failure: { kind: "nothing" },
      },
      {
        kind: "conditional",
        oneIn: 8,
        success: fixedDrop("frostsilver-ingot"),
        failure: { kind: "nothing" },
      },
    ],
  },
} satisfies MonsterDefinition;
