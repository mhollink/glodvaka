import type { QuestDefinition } from "@glodvaka/domain";

export const theForgottenBarrow = {
  id: "the-forgotten-barrow",
  name: "The Forgotten Barrow",
  description:
    "Investigate the restless dead with the help of the barrow watcher.",
  startNpcId: "vidar",
  completionNpcId: "vidar",
  requirements: [
    {
      kind: "quest-status",
      questId: "trouble-in-the-pasture",
      status: "completed",
    },
  ],
  objectives: [
    {
      id: "watcher",
      kind: "speak-to-npc",
      npcId: "hrothgar",
      description: "Ask Hrothgar about the old burial customs.",
    },
    {
      id: "dead-1",
      kind: "kill-monsters",
      monsterId: "skeleton",
      quantity: 15,
      description: "Defeat 15 skeletons.",
    },
    {
      id: "dead-2",
      kind: "kill-monsters",
      monsterId: "zombie",
      quantity: 10,
      description: "Defeat 10 zombies.",
    },
  ],
  stages: [
    {
      id: "watcher",
      title: "The old offerings",
      objectiveIds: ["watcher"],
      guidance: "Speak to Hrothgar at the Old Barrow.",
    },
    {
      id: "dead",
      title: "The restless dead",
      objectiveIds: ["dead-1", "dead-2"],
      guidance: "Fight skeletons and zombies at the Old Barrow.",
    },
  ],
  journal: [
    "Ask Hrothgar about the old burial customs.",
    "Defeat 15 skeletons.",
    "Defeat 10 zombies.",
  ],
  rewards: {
    coins: 5_000,
    experience: [
      { skillId: "attack", amount: 900 },
      { skillId: "constitution", amount: 600 },
    ],
  },
} satisfies QuestDefinition;
