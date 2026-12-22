import type { GatheringActivityDefinition } from "@glodvaka/domain";

export const catchPike = {
  id: "catch-pike",
  kind: "gathering",
  name: "Catch Pike",
  skillId: "fishing",
  durationMs: 18_000,
  experiencePerAction: 15,
  requirements: [{ skillId: "fishing", level: 15 }],
  requiredTool: "fishing-rod",
  rewards: {
    kind: "fixed",
    drops: [{ itemId: "raw-pike", quantity: 1 }],
  },
} satisfies GatheringActivityDefinition;
