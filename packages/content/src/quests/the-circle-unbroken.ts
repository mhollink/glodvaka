import type { QuestDefinition } from "@glodvaka/domain";

export const theCircleUnbroken = {
  id: "the-circle-unbroken",
  name: "The Circle Unbroken",
  description:
    "Investigate the guardians of the Forgotten Circle without claiming to understand its purpose.",
  startNpcId: "soren",
  completionNpcId: "soren",
  requirements: [
    { kind: "quest-status", questId: "the-wardens-path", status: "completed" },
    {
      kind: "quest-status",
      questId: "a-language-of-stone",
      status: "completed",
    },
  ],
  objectives: [
    {
      id: "treants",
      kind: "kill-monsters",
      monsterId: "ancient-treant",
      quantity: 10,
      description: "Defeat 10 ancient treants.",
    },
    {
      id: "guardians",
      kind: "kill-monsters",
      monsterId: "rune-guardian",
      quantity: 10,
      description: "Defeat 10 rune guardians.",
    },
  ],
  stages: [
    {
      id: "treants",
      title: "Among the old trees",
      objectiveIds: ["treants"],
      guidance: "Fight ancient treants at the Forgotten Circle.",
    },
    {
      id: "guardians",
      title: "The silent circle",
      objectiveIds: ["guardians"],
      guidance: "Fight rune guardians at the Forgotten Circle.",
    },
  ],
  journal: ["Defeat 10 ancient treants.", "Defeat 10 rune guardians."],
  rewards: {
    coins: 150_000,
    experience: [
      { skillId: "defense", amount: 15_200 },
      { skillId: "constitution", amount: 12_000 },
    ],
  },
} satisfies QuestDefinition;
