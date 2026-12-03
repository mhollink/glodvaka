import type { MonsterDefinition } from "@glodvaka/domain";
import { currencyRange, fixedDrop } from "../common/loot/loot-builders";

export const coastalRaider = {
  id: "coastal-raider",
  name: "Coastal Raider",
  combat: {
    maxHitpoints: 26,
    attackType: "melee",
    attackIntervalMs: 3500,
    maxHit: 7,
    accuracy: 0.67,
    defense: { melee: 45, ranged: 33, magic: -8 },
  },
  loot: {
    kind: "all",
    rewards: [
      fixedDrop("bones"),
      currencyRange(17, 35),
      {
        kind: "conditional",
        oneIn: 4,
        success: fixedDrop("raw-herring"),
        failure: { kind: "nothing" },
      },
      {
        kind: "conditional",
        oneIn: 64,
        success: fixedDrop("iron-hatchet"),
        failure: { kind: "nothing" },
      },
    ],
  },
} satisfies MonsterDefinition;
