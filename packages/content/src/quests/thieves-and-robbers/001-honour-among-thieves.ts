import { type QuestDefinition, QuestWeight } from "@glodvaka/domain";
import { tutorialCompleted } from "../tutorials";

export const honourAmongThieves = {
  id: "honour-among-thieves",
  name: "Honour Among Thieves",
  description: "Disrupt local outlaw operations.",
  questPoints: QuestWeight.Standard,
  startNpcId: "ragnar",
  completionNpcId: "ragnar",
  requirements: [tutorialCompleted()],
  objectives: [
    {
      id: "supplies",
      kind: "deliver-items",
      npcId: "ragnar",
      description: "Provision the watchmen with food and arms",
      items: [
        { itemId: "brass-long-sword", quantity: 10 },
        { itemId: "bread", quantity: 50 },
      ],
    },
    {
      id: "repairs",
      kind: "deliver-items",
      npcId: "ragnar",
      description: "Prepare the settlement for more raids",
      items: [{ itemId: "birch-plank", quantity: 25 }],
    },
    {
      id: "disruption",
      kind: "kill-monsters",
      monsterId: "outlaw",
      quantity: 100,
      description: "Defeat 100 outlaws",
    },
  ],
  stages: [
    {
      id: "preparations",
      title: "Prepare the watch",
      objectiveIds: ["supplies", "repairs"],
      guidance: "Bring the required materials to Ragnar in Eldenvik.",
    },
    {
      id: "camp",
      title: "Disrupt the camp",
      objectiveIds: ["disruption"],
      guidance: "Fight outlaws at the Outlaw Camp.",
    },
  ],
  journal: ["Prepare the settlement and it's guards", "Deal with the threats"],
  rewards: {
    coins: 3_000,
    experience: [
      { skillId: "attack", amount: 1_200 },
      { skillId: "defense", amount: 700 },
    ],
  },
} satisfies QuestDefinition;
