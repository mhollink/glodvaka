import type { MonsterDefinition } from "@glodvaka/domain";
import { currencyRange, fixedDrop } from "../common/loot/loot-builders";

export const huldra = {
  id: "huldra",
  name: "Huldra",
  combat: {
    maxHitpoints: 84,
    attackType: "magic",
    attackIntervalMs: 4000,
    maxHit: 16,
    accuracy: 0.79,
    defense: { melee: -17, ranged: 28, magic: 73 },
  },
  loot: {
    kind: "all",
    rewards: [
      currencyRange(47, 95),
      {
        kind: "conditional",
        oneIn: 256,
        success: fixedDrop("woodland-amulet"),
        failure: { kind: "nothing" },
      },
      {
        kind: "conditional",
        oneIn: 12,
        success: fixedDrop("huldras-crown"),
        failure: { kind: "nothing" },
      },
      {
        kind: "conditional",
        oneIn: 128,
        success: fixedDrop("black-iron-hatchet"),
        failure: { kind: "nothing" },
      },
    ],
  },
} satisfies MonsterDefinition;
