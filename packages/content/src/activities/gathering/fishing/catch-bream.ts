import type { GatheringActivityDefinition } from "@glodvaka/domain";

export const catchBream = {
  id: "catch-bream",
  kind: "gathering",
  name: "Catch Bream",
  skillId: "fishing",
  durationMs: 8_000,
  experiencePerAction: 4,
  requirements: [{ skillId: "fishing", level: 1 }],
  rewards: {
    kind: "fixed",
    drops: [{ itemId: "raw-bream", quantity: 1 }],
  },
} satisfies GatheringActivityDefinition;
