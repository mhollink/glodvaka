import type { QuestDefinition } from "@glodvaka/domain";

export const theKingWithoutAName = {
  id: "the-king-without-a-name",
  name: "The King Without a Name",
  description:
    "Recover a token from a frost wraith and compare it with the old songs.",
  startNpcId: "hilda",
  completionNpcId: "hilda",
  requirements: [
    { kind: "quest-status", questId: "the-white-silence", status: "completed" },
  ],
  objectives: [
    {
      id: "token",
      kind: "deliver-items",
      items: [{ itemId: "winter-court-token", quantity: 1 }],
      description: "Bring Hilda the winter court token.",
    },
  ],
  stages: [
    {
      id: "token",
      title: "A token from the ice",
      objectiveIds: ["token"],
      guidance:
        "Fight frost wraiths until the unique winter token drops. Bring it to Hilda.",
    },
  ],
  journal: ["Bring Hilda the winter court token."],
  rewards: {
    coins: 50_000,
    experience: [{ skillId: "constitution", amount: 5_500 }],
  },
} satisfies QuestDefinition;
