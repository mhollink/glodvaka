import type { GatheringActivityDefinition } from "@glodvaka/domain";

export const chopOak = {
  id: "chop-oak",
  kind: "gathering",
  name: "Chop Oak Trees",
  skillId: "woodcutting",
  durationMs: 8000,
  experiencePerAction: 10,
  requirements: [{ skillId: "woodcutting", level: 15 }],
  rewards: {
    kind: "fixed",
    drops: [{ itemId: "oak-log", quantity: 1 }],
  },
} satisfies GatheringActivityDefinition;
