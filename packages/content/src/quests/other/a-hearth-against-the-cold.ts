import { type QuestDefinition, QuestWeight } from "@glodvaka/domain";
import { minimalSkillLevel } from "../quest-start-requirements";
import { tutorialCompleted } from "../tutorials";

export const aHearthAgainstTheCold = {
  id: "a-hearth-against-the-cold",
  name: "A Hearth Against the Cold",
  description:
    "Provide warm meals for miners and travellers returning to Ylva's hearth.",
  questPoints: QuestWeight.Minor,
  startNpcId: "ylva",
  completionNpcId: "ylva",
  requirements: [
    tutorialCompleted(),
    minimalSkillLevel("fishing", 15),
    minimalSkillLevel("foraging", 25),
    minimalSkillLevel("cooking", 26),
  ],
  objectives: [
    {
      id: "provisions",
      kind: "deliver-items",
      items: [
        { itemId: "cooked-pike", quantity: 20 },
        { itemId: "cloudberry-pie", quantity: 15 },
      ],
      description: "Deliver 20 cooked pike and 15 cloudberry pies to Ylva.",
    },
  ],
  stages: [
    {
      id: "provisions",
      title: "A Warm Meal",
      objectiveIds: ["provisions"],
      guidance:
        "Bring twenty cooked pike and fifteen cloudberry pies to Ylva in Vintergard. Pike are found at the Silverpeak Fjords, and cloudberries at Rimewood Forest.",
    },
  ],
  journal: [
    "Bring twenty cooked pike and fifteen cloudberry pies to Ylva in Vintergard. Pike are found at the Silverpeak Fjords, and cloudberries at Rimewood Forest.",
  ],
  rewards: {
    coins: 6_000,
    experience: [
      { skillId: "cooking", amount: 2_500 },
      { skillId: "fishing", amount: 1_500 },
      { skillId: "foraging", amount: 1_500 },
    ],
  },
} satisfies QuestDefinition;
