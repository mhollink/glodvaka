import type { GatheringActivityDefinition } from "@glodvaka/domain";

export const catchIskarr = {
  id: "catch-iskarr",
  kind: "gathering",
  name: "Catch Iskarr",
  skillId: "fishing",
  durationMs: 45_000,
  experiencePerAction: 120,
  requirements: [{ skillId: "fishing", level: 60 }],
  requiredTool: "fishing-rod",
  rewards: {
    kind: "fixed",
    drops: [{ itemId: "raw-iskarr", quantity: 1 }],
  },
} satisfies GatheringActivityDefinition;
