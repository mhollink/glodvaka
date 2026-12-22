import type { GatheringActivityDefinition } from "@glodvaka/domain";

export const mineFrostsilver = {
  id: "mine-frostsilver",
  kind: "gathering",
  name: "Mine Frostsilver Ore",
  skillId: "mining",
  durationMs: 45_000,
  experiencePerAction: 120,
  requirements: [{ skillId: "mining", level: 60 }],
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
        drops: [{ itemId: "frostsilver-ore", quantity: 1 }],
      },
    ],
  },
} satisfies GatheringActivityDefinition;
