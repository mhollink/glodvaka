import type { MonsterDefinition } from "@glodvaka/domain";
import { currencyRange, fixedDrop } from "../common/loot/loot-builders";

export const ashenWarlord = {
  id: "ashen-warlord",
  name: "Ashen Warlord",
  combat: {
    maxHitpoints: 100,
    attackType: "melee",
    attackIntervalMs: 3500,
    maxHit: 24,
    accuracy: 0.9,
    defense: { melee: 77, ranged: 56, magic: -14 },
  },
  loot: {
    kind: "all",
    rewards: [
      {
        kind: "quest-item",
        itemId: "scorched-citadel-seal",
        oneIn: 8,
        requirements: [
          {
            kind: "quest-status",
            questId: "the-scorched-record",
            status: "active",
          },
          {
            kind: "quest-stage",
            questId: "the-scorched-record",
            stageId: "seal",
          },
        ],
      },
      fixedDrop("bones"),
      currencyRange(75, 150),
      {
        kind: "conditional",
        oneIn: 512,
        success: fixedDrop("ashen-great-sword"),
        failure: { kind: "nothing" },
      },
      {
        kind: "conditional",
        oneIn: 12,
        success: fixedDrop("embersteel-ingot"),
        failure: { kind: "nothing" },
      },
      {
        kind: "conditional",
        oneIn: 256,
        success: fixedDrop("embersteel-hatchet"),
        failure: { kind: "nothing" },
      },
    ],
  },
} satisfies MonsterDefinition;
