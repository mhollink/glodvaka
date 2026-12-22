import type { GatheringActivityDefinition } from "@glodvaka/domain";

export const chopYew = {
  id: "chop-yew",
  kind: "gathering",
  name: "Chop Yew Trees",
  skillId: "woodcutting",
  durationMs: 30_000,
  experiencePerAction: 60,
  requirements: [{ skillId: "woodcutting", level: 50 }],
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
        drops: [{ itemId: "yew-log", quantity: 1 }],
      },
    ],
  },
} satisfies GatheringActivityDefinition;
