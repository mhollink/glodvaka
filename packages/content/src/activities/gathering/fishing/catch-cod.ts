import type { GatheringActivityDefinition } from "@glodvaka/domain";

export const catchCod = {
  id: "catch-cod",
  kind: "gathering",
  name: "Catch Cod",
  skillId: "fishing",
  durationMs: 15_000,
  experiencePerAction: 23,
  requirements: [{ skillId: "fishing", level: 30 }],
  rewards: {
    kind: "fixed",
    drops: [{ itemId: "raw-cod", quantity: 1 }],
  },
} satisfies GatheringActivityDefinition;
