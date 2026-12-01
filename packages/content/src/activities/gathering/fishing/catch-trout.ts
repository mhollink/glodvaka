import type { GatheringActivityDefinition } from "@glodvaka/domain";

export const catchTrout = {
  id: "catch-trout",
  kind: "gathering",
  name: "Catch Trout",
  skillId: "fishing",
  durationMs: 15_000,
  experiencePerAction: 23,
  requirements: [{ skillId: "fishing", level: 25 }],
  rewards: {
    kind: "fixed",
    drops: [{ itemId: "raw-trout", quantity: 1 }],
  },
} satisfies GatheringActivityDefinition;
