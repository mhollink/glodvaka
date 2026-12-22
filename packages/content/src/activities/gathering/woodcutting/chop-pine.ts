import type { GatheringActivityDefinition } from "@glodvaka/domain";

export const chopPine = {
  id: "chop-pine",
  kind: "gathering",
  name: "Chop Pine Trees",
  skillId: "woodcutting",
  durationMs: 25_000,
  experiencePerAction: 40,
  requirements: [{ skillId: "woodcutting", level: 40 }],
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
        drops: [{ itemId: "pine-log", quantity: 1 }],
      },
    ],
  },
} satisfies GatheringActivityDefinition;
