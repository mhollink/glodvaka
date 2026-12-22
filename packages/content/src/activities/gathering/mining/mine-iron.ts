import type { GatheringActivityDefinition } from "@glodvaka/domain";

export const mineIron = {
  id: "mine-iron",
  kind: "gathering",
  name: "Mine Iron Ore",
  skillId: "mining",
  durationMs: 18_000,
  experiencePerAction: 15,
  requirements: [{ skillId: "mining", level: 15 }],
  requiredTool: "pickaxe",
  rewards: {
    kind: "all",
    rewards: [
      {
        kind: "conditional",
        oneIn: 150,
        success: { kind: "table", tableId: "mining-gems" },
        failure: { kind: "nothing" },
      },
      {
        kind: "fixed",
        drops: [{ itemId: "iron-ore", quantity: 1 }],
      },
    ],
  },
} satisfies GatheringActivityDefinition;
