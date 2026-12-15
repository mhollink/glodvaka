import type { QuestDefinition } from "@glodvaka/domain";

export const theForgottenForge = {
  id: "the-forgotten-forge",
  name: "The Forgotten Forge",
  description: "Investigate the ancient forge guarded by Grjotarr.",
  startNpcId: "gunnar",
  completionNpcId: "gunnar",
  requirements: [
    { kind: "quest-status", questId: "a-masters-measure", status: "completed" },
    { kind: "quest-status", questId: "stones-that-speak", status: "completed" },
  ],
  objectives: [
    {
      id: "guardian",
      kind: "kill-monsters",
      monsterId: "grjotarr",
      quantity: 1,
      description: "Defeat Grjotarr.",
    },
  ],
  stages: [
    {
      id: "guardian",
      title: "The old forge",
      objectiveIds: ["guardian"],
      guidance: "Confront Grjotarr at the Forgotten Forge.",
    },
  ],
  journal: ["Defeat Grjotarr."],
  rewards: {
    coins: 12500,
    experience: [
      { skillId: "attack", amount: 4200 },
      { skillId: "smithing", amount: 3000 },
    ],
  },
} satisfies QuestDefinition;
