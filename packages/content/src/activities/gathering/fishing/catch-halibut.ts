import type { GatheringActivityDefinition } from "@glodvaka/domain";

export const catchHalibut = {
  id: "catch-halibut",
  kind: "gathering",
  name: "Catch Halibut",
  skillId: "fishing",
  durationMs: 15_000,
  experiencePerAction: 23,
  requirements: [{ skillId: "fishing", level: 50 }],
  rewards: {
    kind: "fixed",
    drops: [{ itemId: "raw-halibut", quantity: 1 }],
  },
} satisfies GatheringActivityDefinition;
