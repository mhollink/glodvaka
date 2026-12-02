import type { MonsterDefinition } from "@glodvaka/domain";
import { currencyRange, fixedDrop } from "../common/loot/loot-builders";

export const ashenMarksman = {
  id: "ashen-marksman",
  name: "Ashen Marksman",
  combat: {
    maxHitpoints: 87,
    attackType: "ranged",
    attackIntervalMs: 3500,
    maxHit: 22,
    accuracy: 0.86,
    defense: { melee: 72, ranged: 52, magic: -13 },
  },
  loot: {
    kind: "all",
    rewards: [
      fixedDrop("bones"),
      currencyRange(65, 130),
      {
        kind: "conditional",
        oneIn: 8,
        success: fixedDrop("embersteel-ore"),
        failure: { kind: "nothing" },
      },
    ],
  },
} satisfies MonsterDefinition;
