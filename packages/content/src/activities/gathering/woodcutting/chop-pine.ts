import type { GatheringActivityDefinition } from "@glodvaka/domain";

export const chopPine = {
  id: "chop-pine",
  kind: "gathering",
  name: "Chop Pine Trees",
  skillId: "woodcutting",
  durationMs: 25_000,
  experiencePerAction: 40,
  requirements: [{ skillId: "woodcutting", level: 40 }],
  rewards: {
    kind: "fixed",
    drops: [{ itemId: "pine-log", quantity: 1 }],
  },
} satisfies GatheringActivityDefinition;
