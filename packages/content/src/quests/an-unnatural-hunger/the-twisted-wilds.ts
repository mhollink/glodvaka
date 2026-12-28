import { type QuestDefinition, QuestWeight } from "@glodvaka/domain";
import { minimalSkillLevel, questComplete } from "../quest-start-requirements";
import { beneathTheRoots } from "./beneath-the-roots";

export const theTwistedWilds = {
  id: "the-twisted-wilds",
  name: "The Twisted Wilds",
  description:
    "Contain the corrupted wolves of Eldermoor and recover evidence for further research.",
  questPoints: QuestWeight.Substantial,
  startNpcId: "alva",
  completionNpcId: "alva",
  requirements: [
    questComplete(beneathTheRoots),
    minimalSkillLevel("cooking", 46),
    minimalSkillLevel("foraging", 45),
  ],
  objectives: [
    {
      id: "prepare",
      kind: "deliver-items",
      npcId: "alva",
      items: [
        { itemId: "salmon-and-kelp", quantity: 100 },
        { itemId: "spiritroot", quantity: 10 },
      ],
      description: "Deliver provisions and spiritroot to Alva.",
    },
    {
      id: "wolves",
      kind: "kill-monsters",
      monsterId: "corrupted-wolf",
      quantity: 300,
      description: "Defeat 300 corrupted wolves.",
    },
    {
      id: "heart",
      kind: "deliver-items",
      items: [{ itemId: "corrupted-heart", quantity: 1 }],
      description: "Return the Corrupted Heart to Alva.",
    },
  ],
  stages: [
    {
      id: "preparations",
      title: "Prepare for the Corruption",
      objectiveIds: ["prepare"],
      guidance:
        "Bring Salmon and Kelp and Spiritroot to Alva in Alvheim. Kelp is found at Greywater Coast.",
    },
    {
      id: "corrupted-wolves",
      title: "Deal with the Wolves",
      objectiveIds: ["wolves", "heart"],
      guidance:
        "Defeat 300 corrupted wolves in Duskgrove and recover a Corrupted Heart. Return to Alva with the heart.",
    },
  ],
  journal: [
    "Bring Salmon and Kelp and Spiritroot to Alva in Alvheim. Kelp is found at Greywater Coast.",
    "Defeat 300 corrupted wolves in Duskgrove and recover a Corrupted Heart. Return to Alva with the heart.",
  ],
  rewards: {
    coins: 75_000,
    items: [{ itemId: "rootwardens-grips", quantity: 1 }],
    experience: [
      { skillId: "attack", amount: 8_000 },
      { skillId: "strength", amount: 8_000 },
      { skillId: "defense", amount: 10_000 },
      { skillId: "constitution", amount: 14_000 },
      { skillId: "cooking", amount: 5_000 },
    ],
  },
} satisfies QuestDefinition;
