import type { GatheringActivityDefinition } from "@glodvaka/domain";

export const chopIronwood = {
  id: "chop-ironwood",
  kind: "gathering",
  name: "Chop Ironwood Trees",
  skillId: "woodcutting",
  durationMs: 45_000,
  experiencePerAction: 120,
  requirements: [{ skillId: "woodcutting", level: 60 }],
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
        drops: [{ itemId: "ironwood-log", quantity: 1 }],
      },
    ],
  },
} satisfies GatheringActivityDefinition;
