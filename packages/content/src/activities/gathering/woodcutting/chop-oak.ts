import type { GatheringActivityDefinition } from "@glodvaka/domain";

export const chopOak = {
  id: "chop-oak",
  kind: "gathering",
  name: "Chop Oak Trees",
  skillId: "woodcutting",
  durationMs: 12_000,
  experiencePerAction: 10,
  requirements: [{ skillId: "woodcutting", level: 15 }],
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
        drops: [{ itemId: "oak-log", quantity: 1 }],
      },
    ],
  },
} satisfies GatheringActivityDefinition;
