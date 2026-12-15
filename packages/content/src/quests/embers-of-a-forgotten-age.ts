import type { QuestDefinition } from "@glodvaka/domain";

export const embersOfAForgottenAge = {
  id: "embers-of-a-forgotten-age",
  name: "Embers of a Forgotten Age",
  description:
    "Face the guardians of the ancient wastes and return with an account of the Eternal Crucible.",
  startNpcId: "vigdis",
  completionNpcId: "vigdis",
  requirements: [
    {
      kind: "quest-status",
      questId: "the-scorched-record",
      status: "completed",
    },
    { kind: "quest-status", questId: "fire-in-the-metal", status: "completed" },
  ],
  objectives: [
    {
      id: "hollow-1",
      kind: "kill-monsters",
      monsterId: "fire-jotunn",
      quantity: 10,
      description: "Defeat 10 fire jotnar.",
    },
    {
      id: "hollow-2",
      kind: "kill-monsters",
      monsterId: "infernal-guardian",
      quantity: 10,
      description: "Defeat 10 infernal guardians.",
    },
    {
      id: "crucible",
      kind: "kill-monsters",
      monsterId: "varkadr",
      quantity: 1,
      description: "Defeat Varkadr.",
    },
  ],
  stages: [
    {
      id: "hollow",
      title: "Surtr's Hollow",
      objectiveIds: ["hollow-1", "hollow-2"],
      guidance: "Fight fire jotnar and infernal guardians in Surtr's Hollow.",
    },
    {
      id: "crucible",
      title: "The Eternal Crucible",
      objectiveIds: ["crucible"],
      guidance:
        "Face Varkadr at the Eternal Crucible with suitable equipment and food.",
    },
  ],
  journal: [
    "Defeat 10 fire jotnar.",
    "Defeat 10 infernal guardians.",
    "Defeat Varkadr.",
  ],
  rewards: {
    coins: 500_000,
    experience: [
      { skillId: "attack", amount: 36_000 },
      { skillId: "defense", amount: 28_000 },
      { skillId: "constitution", amount: 24_000 },
    ],
  },
} satisfies QuestDefinition;
