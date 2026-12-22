import type { GatheringActivityDefinition } from "@glodvaka/domain";

export const chopWillow = {
  id: "chop-willow",
  kind: "gathering",
  name: "Chop Willow Trees",
  skillId: "woodcutting",
  durationMs: 16_000,
  experiencePerAction: 20,
  requirements: [{ skillId: "woodcutting", level: 30 }],
  requiredTool: "hatchet",
  rewards: {
    kind: "all",
    rewards: [
      {
        kind: "table",
        tableId: "woodcutting-roots",
      },
      {
        kind: "fixed",
        drops: [{ itemId: "willow-log", quantity: 1 }],
      },
    ],
  },
} satisfies GatheringActivityDefinition;
