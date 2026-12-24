import type { QuestDefinition } from "@glodvaka/domain";

export const wolvesAtTheGate = {
  id: "wolves-at-the-gate",
  name: "Wolves at the Gate",
  description: "Investigate unusually bold wolves and pass the warning north.",
  startNpcId: "ragnar",
  completionNpcId: "ragnar",
  requirements: [
    {
      kind: "quest-status",
      questId: "trouble-in-the-pasture",
      status: "completed",
    },
  ],
  objectives: [
    {
      id: "wolves",
      kind: "kill-monsters",
      monsterId: "grey-wolf",
      quantity: 20,
      description: "Defeat 20 grey wolves.",
    },
    {
      id: "evidence",
      kind: "deliver-items",
      items: [{ itemId: "wolf-fang", quantity: 3 }],
      description: "Deliver 3 wolf fangs to Ragnar.",
    },
  ],
  stages: [
    {
      id: "wolves",
      title: "The road patrol",
      objectiveIds: ["wolves"],
      guidance: "Defeat wolves at Wolf Clearing.",
    },
    {
      id: "evidence",
      title: "Evidence for the watch",
      objectiveIds: ["evidence"],
      guidance:
        "Bring three wolf fangs to Ragnar; fangs are ordinary drops and may already be in your bank.",
    },
  ],
  journal: ["Defeat 20 grey wolves.", "Deliver 3 wolf fangs to Ragnar."],
  rewards: {
    coins: 2_600,
    experience: [{ skillId: "attack", amount: 800 }],
  },
} satisfies QuestDefinition;
