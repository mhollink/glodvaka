import type { GatheringActivityDefinition } from "@glodvaka/domain";

export const mineEmbersteel = {
  id: "mine-embersteel",
  kind: "gathering",
  name: "Mine Embersteel Ore",
  skillId: "mining",
  durationMs: 60_000,
  experiencePerAction: 220,
  requirements: [{ skillId: "mining", level: 75 }],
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
        drops: [{ itemId: "embersteel-ore", quantity: 1 }],
      },
    ],
  },
} satisfies GatheringActivityDefinition;
