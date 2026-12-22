import type { GatheringActivityDefinition } from "@glodvaka/domain";

export const catchTrout = {
  id: "catch-trout",
  kind: "gathering",
  name: "Catch Trout",
  skillId: "fishing",
  durationMs: 18_000,
  experiencePerAction: 20,
  requirements: [{ skillId: "fishing", level: 25 }],
  requiredTool: "fishing-rod",
  rewards: {
    kind: "fixed",
    drops: [{ itemId: "raw-trout", quantity: 1 }],
  },
} satisfies GatheringActivityDefinition;
