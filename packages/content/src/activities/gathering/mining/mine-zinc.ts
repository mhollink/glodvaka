import type { GatheringActivityDefinition } from "@glodvaka/domain";

export const mineZinc = {
  id: "mine-zinc",
  kind: "gathering",
  name: "Mine Zinc Ore",
  skillId: "mining",
  durationMs: 10_000,
  experiencePerAction: 5,
  requirements: [{ skillId: "mining", level: 1 }],
  requiredTool: "pickaxe",
  rewards: {
    kind: "all",
    rewards: [
      {
        kind: "conditional",
        oneIn: 250,
        success: { kind: "table", tableId: "mining-gems" },
        failure: { kind: "nothing" },
      },
      {
        kind: "fixed",
        drops: [{ itemId: "zinc-ore", quantity: 1 }],
      },
    ],
  },
} satisfies GatheringActivityDefinition;
