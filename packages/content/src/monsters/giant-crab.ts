import type { MonsterDefinition } from "@glodvaka/domain";
import { currencyRange, fixedDrop } from "../common/loot/loot-builders";

export const giantCrab = {
  id: "giant-crab",
  name: "Giant Crab",
  combat: {
    maxHitpoints: 15,
    attackType: "melee",
    attackIntervalMs: 3500,
    maxHit: 5,
    accuracy: 0.64,
    defense: { melee: 42, ranged: 30, magic: -8 },
  },
  loot: {
    kind: "all",
    rewards: [
      {
        kind: "quest-item",
        itemId: "salt-worn-locket",
        oneIn: 10,
        requirements: [
          {
            kind: "quest-status",
            questId: "borrowed-by-the-tide",
            status: "active",
          },
          {
            kind: "quest-stage",
            questId: "borrowed-by-the-tide",
            stageId: "rocks",
          },
        ],
      },
      {
        kind: "quest-item",
        itemId: "salt-worn-locket",
        oneIn: 10,
        requirements: [
          {
            kind: "quest-status",
            questId: "borrowed-by-the-tide",
            status: "active",
          },
          {
            kind: "quest-stage",
            questId: "borrowed-by-the-tide",
            stageId: "identify",
          },
        ],
      },
      currencyRange(11, 22),
      {
        kind: "conditional",
        oneIn: 3,
        success: fixedDrop("sea-lettuce"),
        failure: { kind: "nothing" },
      },
    ],
  },
} satisfies MonsterDefinition;
