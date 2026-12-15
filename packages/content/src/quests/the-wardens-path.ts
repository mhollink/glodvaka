import type { QuestDefinition } from "@glodvaka/domain";

export const theWardensPath = {
  id: "the-wardens-path",
  name: "The Warden's Path",
  description:
    "Help the forest warden investigate dangerous creatures on the woodland paths.",
  startNpcId: "liv",
  completionNpcId: "liv",
  objectives: [
    {
      id: "wolves",
      kind: "kill-monsters",
      monsterId: "corrupted-wolf",
      quantity: 25,
      description: "Defeat 25 corrupted wolves.",
    },
    {
      id: "wraiths",
      kind: "kill-monsters",
      monsterId: "forest-wraith",
      quantity: 15,
      description: "Defeat 15 forest wraiths.",
    },
  ],
  stages: [
    {
      id: "wolves",
      title: "Keep the paths clear",
      objectiveIds: ["wolves"],
      guidance: "Fight corrupted wolves in Duskgrove.",
    },
    {
      id: "wraiths",
      title: "The darker paths",
      objectiveIds: ["wraiths"],
      guidance: "Fight forest wraiths in Duskgrove.",
    },
  ],
  journal: ["Defeat 25 corrupted wolves.", "Defeat 15 forest wraiths."],
  rewards: {
    coins: 40_000,
    experience: [
      { skillId: "attack", amount: 6_500 },
      { skillId: "constitution", amount: 4_500 },
    ],
  },
} satisfies QuestDefinition;
