import type { MonsterDefinition } from "@glodvaka/domain";
import { currencyRange, fixedDrop } from "../common/loot/loot-builders";

export const varkadr = {
  id: "varkadr",
  name: "Varkaðr, the Ashen King",
  combat: {
    maxHitpoints: 712,
    attackType: "melee",
    attackIntervalMs: 5000,
    maxHit: 49,
    accuracy: 0.95,
    defense: { melee: 100, ranged: 80, magic: 0 },
  },
  loot: {
    kind: "all",
    rewards: [
      currencyRange(260, 520),
      fixedDrop("rune-fragment", 3),
      {
        kind: "conditional",
        oneIn: 256,
        success: fixedDrop("worldbreaker"),
        failure: { kind: "nothing" },
      },
      {
        kind: "conditional",
        oneIn: 128,
        success: fixedDrop("ashen-kings-cuirass"),
        failure: { kind: "nothing" },
      },
      {
        kind: "conditional",
        oneIn: 64,
        success: fixedDrop("eternal-ember"),
        failure: { kind: "nothing" },
      },
      {
        kind: "conditional",
        oneIn: 2,
        success: fixedDrop("embersteel-ingot"),
        failure: { kind: "nothing" },
      },
      {
        kind: "conditional",
        oneIn: 12,
        success: fixedDrop("uncut-ruby"),
        failure: { kind: "nothing" },
      },
    ],
  },
} satisfies MonsterDefinition;
