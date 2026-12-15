import type { QuestDefinition } from "@glodvaka/domain";

export const woodOlderThanMemory = {
  id: "wood-older-than-memory",
  name: "Wood Older Than Memory",
  description: "Study elderwood by gathering and working a small sample.",
  startNpcId: "arvid",
  completionNpcId: "arvid",
  requirements: [
    {
      kind: "quest-status",
      questId: "grain-of-the-mountain",
      status: "completed",
    },
    { kind: "skill-level", skillId: "woodcutting", level: 75 },
    { kind: "skill-level", skillId: "woodworking", level: 75 },
  ],
  objectives: [
    {
      id: "logs",
      kind: "gather-items",
      activityId: "chop-elderwood",
      itemId: "elderwood-log",
      quantity: 12,
      description: "Gather 12 elderwood logs.",
      nodeId: "eldermoor-elderwild",
    },
    {
      id: "planks",
      kind: "produce-items",
      activityId: "craft-elderwood-plank",
      itemId: "elderwood-plank",
      quantity: 6,
      description: "Make 6 elderwood planks.",
    },
  ],
  stages: [
    {
      id: "logs",
      title: "Elderwood sample",
      objectiveIds: ["logs"],
      guidance: "Chop elderwood in Elderwild.",
    },
    {
      id: "planks",
      title: "Read the grain",
      objectiveIds: ["planks"],
      guidance: "Make elderwood planks at a sawmill.",
    },
  ],
  journal: ["Gather 12 elderwood logs.", "Make 6 elderwood planks."],
  rewards: {
    coins: 50_000,
    experience: [
      { skillId: "woodworking", amount: 9_900 },
      { skillId: "woodcutting", amount: 7_200 },
    ],
  },
} satisfies QuestDefinition;
