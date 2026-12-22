import type { GatheringActivityDefinition } from "@glodvaka/domain";

export const chopElderwood = {
  id: "chop-elderwood",
  kind: "gathering",
  name: "Chop Elderwood Trees",
  skillId: "woodcutting",
  durationMs: 60_000,
  experiencePerAction: 220,
  requirements: [{ skillId: "woodcutting", level: 75 }],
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
        drops: [{ itemId: "elderwood-log", quantity: 1 }],
      },
    ],
  },
} satisfies GatheringActivityDefinition;
