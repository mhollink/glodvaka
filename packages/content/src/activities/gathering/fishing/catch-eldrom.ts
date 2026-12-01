import type { GatheringActivityDefinition } from "@glodvaka/domain";

export const catchEldrom = {
  id: "catch-eldrom",
  kind: "gathering",
  name: "Catch Eldrom",
  skillId: "fishing",
  durationMs: 10_000,
  experiencePerAction: 12,
  requirements: [{ skillId: "fishing", level: 75 }],
  rewards: {
    kind: "fixed",
    drops: [{ itemId: "raw-eldrom", quantity: 1 }],
  },
} satisfies GatheringActivityDefinition;
