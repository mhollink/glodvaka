import type { GatheringActivityDefinition } from "@glodvaka/domain";

export const gatherBlackbriarBerries = {
  id: "gather-blackbriar-berries",
  kind: "gathering",
  name: "Gather Blackbriar Berries",
  skillId: "foraging",
  durationMs: 15_000,
  experiencePerAction: 24,
  requirements: [{ skillId: "foraging", level: 40 }],
  rewards: {
    kind: "all",
    rewards: [
      {
        kind: "table",
        tableId: "foraging-herbs",
      },
      {
        kind: "fixed",
        drops: [{ itemId: "blackbriar-berries", quantity: 1 }],
      },
    ],
  },
} satisfies GatheringActivityDefinition;
