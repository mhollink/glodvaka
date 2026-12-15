import type { QuestDefinition } from "@glodvaka/domain";

export const theTideKeepsItsDead = {
  id: "the-tide-keeps-its-dead",
  name: "The Tide Keeps Its Dead",
  description:
    "Investigate the drowned barrow without disturbing its old traditions.",
  startNpcId: "runa",
  completionNpcId: "runa",
  requirements: [
    {
      kind: "quest-status",
      questId: "the-forgotten-barrow",
      status: "completed",
    },
  ],
  objectives: [
    {
      id: "warriors",
      kind: "kill-monsters",
      monsterId: "drowned-warrior",
      quantity: 20,
      description: "Defeat 20 drowned warriors.",
    },
    {
      id: "seers",
      kind: "kill-monsters",
      monsterId: "drowned-seer",
      quantity: 10,
      description: "Defeat 10 drowned seers.",
    },
  ],
  stages: [
    {
      id: "warriors",
      title: "The drowned warriors",
      objectiveIds: ["warriors"],
      guidance: "Fight drowned warriors at the Drowned Barrow.",
    },
    {
      id: "seers",
      title: "The voices below",
      objectiveIds: ["seers"],
      guidance: "Fight drowned seers at the Drowned Barrow.",
    },
  ],
  journal: ["Defeat 20 drowned warriors.", "Defeat 10 drowned seers."],
  rewards: {
    coins: 20_000,
    experience: [{ skillId: "constitution", amount: 5_750 }],
  },
} satisfies QuestDefinition;
