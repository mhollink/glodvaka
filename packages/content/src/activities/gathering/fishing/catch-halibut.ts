import type { GatheringActivityDefinition } from "@glodvaka/domain";

export const catchHalibut = {
  id: "catch-halibut",
  kind: "gathering",
  name: "Catch Halibut",
  skillId: "fishing",
  durationMs: 40_000,
  experiencePerAction: 80,
  requirements: [{ skillId: "fishing", level: 50 }],
  requiredTool: "fishing-rod",
  rewards: {
    kind: "fixed",
    drops: [{ itemId: "raw-halibut", quantity: 1 }],
  },
} satisfies GatheringActivityDefinition;
