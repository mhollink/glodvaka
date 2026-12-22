import type { GatheringActivityDefinition } from "@glodvaka/domain";

export const mineCoal = {
  id: "mine-coal",
  kind: "gathering",
  name: "Mine Coal",
  skillId: "mining",
  durationMs: 24_000,
  experiencePerAction: 30,
  requirements: [{ skillId: "mining", level: 30 }],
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
        drops: [{ itemId: "coal", quantity: 1 }],
      },
    ],
  },
} satisfies GatheringActivityDefinition;
