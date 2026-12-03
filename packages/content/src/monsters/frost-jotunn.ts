import type { MonsterDefinition } from "@glodvaka/domain";
import { currencyRange, fixedDrop } from "../common/loot/loot-builders";

export const frostJotunn = {
  id: "frost-jotunn",
  name: "Frost Jötunn",
  combat: {
    maxHitpoints: 101,
    attackType: "melee",
    attackIntervalMs: 5000,
    maxHit: 20,
    accuracy: 0.84,
    defense: { melee: 94, ranged: 62, magic: 31 },
  },
  loot: {
    kind: "all",
    rewards: [
      fixedDrop("bones"),
      currencyRange(60, 120),
      {
        kind: "conditional",
        oneIn: 512,
        success: fixedDrop("jotunn-battleaxe"),
        failure: { kind: "nothing" },
      },
      {
        kind: "conditional",
        oneIn: 10,
        success: fixedDrop("frostsilver-ingot"),
        failure: { kind: "nothing" },
      },
      {
        kind: "conditional",
        oneIn: 128,
        success: fixedDrop("frostsilver-hatchet"),
        failure: { kind: "nothing" },
      },
    ],
  },
} satisfies MonsterDefinition;
