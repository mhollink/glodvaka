import type { GatheringActivityDefinition } from "@glodvaka/domain";

export const mineCopper = {
  id: "mine-copper",
  kind: "gathering",
  name: "Mine Copper Ore",
  skillId: "mining",
  durationMs: 12_000,
  experiencePerAction: 6,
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
        drops: [{ itemId: "copper-ore", quantity: 1 }],
      },
    ],
  },
} satisfies GatheringActivityDefinition;
