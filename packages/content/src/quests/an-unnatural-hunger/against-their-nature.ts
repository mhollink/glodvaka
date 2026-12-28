import { type QuestDefinition, QuestWeight } from "@glodvaka/domain";
import { questComplete } from "../quest-start-requirements";
import { wolvesAtTheGate } from "./wolves-at-the-gate";

export const againstTheirNature = {
  id: "against-their-nature",
  name: "Against Their Nature",
  description:
    "Investigate whether the wolves are affected by an ordinary natural cause.",
  questPoints: QuestWeight.Minor,
  startNpcId: "renfri",
  completionNpcId: "sven",
  requirements: [questComplete(wolvesAtTheGate)],
  objectives: [
    {
      id: "samples",
      kind: "deliver-items",
      npcId: "renfri",
      items: [
        { itemId: "bilberries", quantity: 50 },
        { itemId: "elderberries", quantity: 50 },
        { itemId: "yarrow", quantity: 10 },
        { itemId: "mugwort", quantity: 1 },
      ],
      description: "Deliver samples of Goldvale plants to Renfri.",
    },
    {
      id: "compare",
      kind: "speak-to-npc",
      npcId: "sven",
      description: "Compare Renfri’s findings with Sven’s observations.",
    },
  ],
  stages: [
    {
      id: "gathering-samples",
      title: "Gathering Samples",
      objectiveIds: ["samples"],
      guidance:
        "Bring the berries and herbs to Renfri in Greenhollow. Herbs sometimes appear while foraging.",
    },
    {
      id: "comparing-findings",
      title: "Comparing Findings",
      objectiveIds: ["compare"],
      guidance: "Speak with Sven in Rimewood Forest in Frosthollow.",
    },
  ],
  journal: [
    "Bring the berries and herbs to Renfri in Greenhollow. Herbs sometimes appear while foraging.",
    "Speak with Sven in Rimewood Forest in Frosthollow.",
  ],
  rewards: {
    coins: 3_500,
    experience: [{ skillId: "foraging", amount: 2_500 }],
  },
} satisfies QuestDefinition;
