import type { MonsterDefinition } from "@glodvaka/domain";
import { currencyRange, fixedDrop } from "../common/loot/loot-builders";

export const rogueMiner = {
  id: "rogue-miner",
  name: "Rogue Miner",
  combat: {
    maxHitpoints: 27,
    attackType: "melee",
    attackIntervalMs: 3500,
    maxHit: 8,
    accuracy: 0.68,
    defense: { melee: 46, ranged: 34, magic: -8 },
  },
  loot: {
    kind: "all",
    rewards: [
      {
        kind: "quest-item",
        itemId: "missing-miners-pendant",
        oneIn: 5,
        requirements: [
          {
            kind: "quest-status",
            questId: "beneath-the-broken-pick",
            status: "active",
          },
          {
            kind: "quest-stage",
            questId: "beneath-the-broken-pick",
            stageId: "pendant",
          },
        ],
      },
      fixedDrop("bones"),
      currencyRange(19, 38),
      {
        kind: "conditional",
        oneIn: 3,
        success: fixedDrop("iron-ore"),
        failure: { kind: "nothing" },
      },
      {
        kind: "conditional",
        oneIn: 32,
        success: fixedDrop("iron-pickaxe"),
        failure: { kind: "nothing" },
      },
    ],
  },
} satisfies MonsterDefinition;
