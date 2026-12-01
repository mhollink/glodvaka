import type { GatheringActivityDefinition } from "@glodvaka/domain";

export const chopElderwood = {
  id: "chop-elderwood",
  kind: "gathering",
  name: "Chop Elderwood Trees",
  skillId: "woodcutting",
  durationMs: 10000,
  experiencePerAction: 14,
  requirements: [{ skillId: "woodcutting", level: 75 }],
  rewards: {
    kind: "fixed",
    drops: [{ itemId: "elderwood-log", quantity: 1 }],
  },
} satisfies GatheringActivityDefinition;
