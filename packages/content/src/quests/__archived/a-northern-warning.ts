import type { QuestDefinition } from "@glodvaka/domain";

export const aNorthernWarning = {
  id: "a-northern-warning",
  name: "A Northern Warning",
  description:
    "Follow Ragnar's warning and learn what has disturbed the northern woods.",
  startNpcId: "freydis",
  completionNpcId: "freydis",
  requirements: [
    {
      kind: "quest-status",
      questId: "wolves-at-the-gate",
      status: "completed",
    },
  ],
  objectives: [
    {
      id: "tracks",
      kind: "speak-to-npc",
      npcId: "sven",
      description: "Ask Sven about frost wolf tracks.",
    },
    {
      id: "wolves",
      kind: "kill-monsters",
      monsterId: "frost-wolf",
      quantity: 30,
      description: "Defeat 30 frost wolves.",
    },
  ],
  stages: [
    {
      id: "tracks",
      title: "A trapper's account",
      objectiveIds: ["tracks"],
      guidance: "Speak to Sven in Rimewood Forest.",
    },
    {
      id: "wolves",
      title: "Secure the woodland",
      objectiveIds: ["wolves"],
      guidance: "Fight frost wolves in Rimewood Forest.",
    },
  ],
  journal: ["Ask Sven about frost wolf tracks.", "Defeat 30 frost wolves."],
  rewards: {
    coins: 12_500,
    experience: [{ skillId: "attack", amount: 2_200 }],
  },
} satisfies QuestDefinition;
