import type { GatheringActivityDefinition } from "@glodvaka/domain";

export const catchEldorm = {
  id: "catch-eldorm",
  kind: "gathering",
  name: "Catch Eldorm",
  skillId: "fishing",
  durationMs: 60_000,
  experiencePerAction: 220,
  requirements: [{ skillId: "fishing", level: 75 }],
  requiredTool: "fishing-rod",
  rewards: {
    kind: "fixed",
    drops: [{ itemId: "raw-eldorm", quantity: 1 }],
  },
} satisfies GatheringActivityDefinition;
