import type { GatheringActivityDefinition } from "@glodvaka/domain";

export const chopBirch = {
  id: "chop-birch",
  kind: "gathering",
  name: "Chop Birch Trees",
  skillId: "woodcutting",
  durationMs: 10_000,
  experiencePerAction: 5,
  requirements: [{ skillId: "woodcutting", level: 1 }],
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
        drops: [{ itemId: "birch-log", quantity: 1 }],
      },
    ],
  },
} satisfies GatheringActivityDefinition;
