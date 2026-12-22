import type { GatheringActivityDefinition } from "@glodvaka/domain";

export const catchCod = {
  id: "catch-cod",
  kind: "gathering",
  name: "Catch Cod",
  skillId: "fishing",
  durationMs: 24_000,
  experiencePerAction: 30,
  requirements: [{ skillId: "fishing", level: 30 }],
  requiredTool: "fishing-rod",
  rewards: {
    kind: "fixed",
    drops: [{ itemId: "raw-cod", quantity: 1 }],
  },
} satisfies GatheringActivityDefinition;
