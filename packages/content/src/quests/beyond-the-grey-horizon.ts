import type { QuestDefinition } from "@glodvaka/domain";

export const beyondTheGreyHorizon = {
  id: "beyond-the-grey-horizon",
  name: "Beyond the Grey Horizon",
  description:
    "Collect accounts of the strange coastline and report them to the harbour master.",
  startNpcId: "magnus",
  completionNpcId: "solveig",
  requirements: [
    {
      kind: "quest-status",
      questId: "the-tide-keeps-its-dead",
      status: "completed",
    },
    { kind: "quest-status", questId: "the-coast-watch", status: "completed" },
  ],
  objectives: [
    {
      id: "tales",
      kind: "speak-to-npc",
      npcId: "runa",
      description: "Ask Runa about the coast beyond Westshore.",
    },
    {
      id: "harbour",
      kind: "speak-to-npc",
      npcId: "solveig",
      description: "Report the accounts to Solveig.",
    },
  ],
  stages: [
    {
      id: "tales",
      title: "Accounts of the tide",
      objectiveIds: ["tales"],
      guidance: "Speak to Runa in Havngard.",
    },
    {
      id: "harbour",
      title: "Record the accounts",
      objectiveIds: ["harbour"],
      guidance: "Report Runa's account to Solveig in Northport.",
    },
  ],
  journal: [
    "Ask Runa about the coast beyond Westshore.",
    "Report the accounts to Solveig.",
  ],
  rewards: {
    coins: 25_000,
    experience: [{ skillId: "fishing", amount: 1_400 }],
  },
} satisfies QuestDefinition;
