import type { GatheringActivityDefinition } from "@glodvaka/domain";

export const catchEldorm = {
  id: "catch-eldorm",
  kind: "gathering",
  name: "Catch Eldorm",
  skillId: "fishing",
  durationMs: 10_000,
  experiencePerAction: 12,
  requirements: [{ skillId: "fishing", level: 75 }],
  rewards: {
    kind: "fixed",
    drops: [{ itemId: "raw-eldorm", quantity: 1 }],
  },
} satisfies GatheringActivityDefinition;
