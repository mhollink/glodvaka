import type { QuestDefinition } from "@glodvaka/domain";

export const honourAmongThieves = {
  id: "honour-among-thieves",
  name: "Honour Among Thieves",
  description:
    "Learn who supplies the local outlaws by recovering their sealed dispatch.",
  startNpcId: "ragnar",
  completionNpcId: "ragnar",
  requirements: [
    {
      kind: "quest-status",
      questId: "wolves-at-the-gate",
      status: "completed",
    },
  ],
  objectives: [
    {
      id: "camp",
      kind: "kill-monsters",
      monsterId: "outlaw",
      quantity: 25,
      description: "Defeat 25 outlaws.",
    },
    {
      id: "dispatch",
      kind: "deliver-items",
      items: [{ itemId: "outlaw-dispatch", quantity: 1 }],
      description: "Return the sealed outlaw dispatch to Ragnar.",
    },
  ],
  stages: [
    {
      id: "camp",
      title: "Disrupt the camp",
      objectiveIds: ["camp"],
      guidance: "Fight outlaws at the Outlaw Camp.",
    },
    {
      id: "dispatch",
      title: "Find the dispatch",
      objectiveIds: ["dispatch"],
      guidance:
        "Defeat the Outlaw Leader until his unique sealed dispatch drops, then return it to Ragnar.",
    },
  ],
  journal: [
    "Defeat 25 outlaws.",
    "Return the sealed outlaw dispatch to Ragnar.",
  ],
  rewards: {
    coins: 5_000,
    experience: [
      { skillId: "attack", amount: 1_200 },
      { skillId: "defense", amount: 700 },
    ],
  },
} satisfies QuestDefinition;
