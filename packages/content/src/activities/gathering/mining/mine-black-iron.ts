import type { GatheringActivityDefinition } from "@glodvaka/domain";

export const mineBlackIron = {
  id: "mine-black-iron",
  kind: "gathering",
  name: "Mine Black Iron Ore",
  skillId: "mining",
  durationMs: 40_000,
  experiencePerAction: 80,
  requirements: [{ skillId: "mining", level: 50 }],
  requiredTool: "pickaxe",
  rewards: {
    kind: "all",
    rewards: [
      {
        kind: "conditional",
        oneIn: 100,
        success: { kind: "table", tableId: "mining-gems" },
        failure: { kind: "nothing" },
      },
      {
        kind: "fixed",
        drops: [{ itemId: "black-iron-ore", quantity: 1 }],
      },
    ],
  },
} satisfies GatheringActivityDefinition;
