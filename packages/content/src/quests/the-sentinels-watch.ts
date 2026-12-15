import type { QuestDefinition } from "@glodvaka/domain";

export const theSentinelsWatch = {
  id: "the-sentinels-watch",
  name: "The Sentinel's Watch",
  description:
    "Assist the lone sentinel and investigate the creatures emerging from the wastes.",
  startNpcId: "tyrvald",
  completionNpcId: "tyrvald",
  requirements: [
    {
      kind: "quest-status",
      questId: "beyond-the-frozen-throne",
      status: "completed",
    },
  ],
  objectives: [
    {
      id: "hounds",
      kind: "kill-monsters",
      monsterId: "ash-hound",
      quantity: 30,
      description: "Defeat 30 ash hounds.",
    },
    {
      id: "elementals",
      kind: "kill-monsters",
      monsterId: "cinder-elemental",
      quantity: 20,
      description: "Defeat 20 cinder elementals.",
    },
  ],
  stages: [
    {
      id: "hounds",
      title: "The perimeter",
      objectiveIds: ["hounds"],
      guidance: "Fight ash hounds in the Cinder Wastes.",
    },
    {
      id: "elementals",
      title: "Movement in the ash",
      objectiveIds: ["elementals"],
      guidance: "Fight cinder elementals in the Cinder Wastes.",
    },
  ],
  journal: ["Defeat 30 ash hounds.", "Defeat 20 cinder elementals."],
  rewards: {
    coins: 100_000,
    experience: [
      { skillId: "attack", amount: 13_800 },
      { skillId: "defense", amount: 10_500 },
    ],
  },
} satisfies QuestDefinition;
