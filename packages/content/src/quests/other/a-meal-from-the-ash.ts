import { type QuestDefinition, QuestWeight } from "@glodvaka/domain";
import { minimalSkillLevel } from "../quest-start-requirements";
import { tutorialCompleted } from "../tutorials";

export const aMealFromTheAsh = {
  id: "a-meal-from-the-ash",
  name: "A Meal from the Ash",
  description:
    "Learn about the mushrooms that thrive in Ashenfields and prepare a local meal for Reykdal's hearth.",
  questPoints: QuestWeight.Standard,
  startNpcId: "signy",
  completionNpcId: "signy",
  requirements: [
    tutorialCompleted(),
    minimalSkillLevel("foraging", 50),
    minimalSkillLevel("cooking", 52),
  ],
  objectives: [
    {
      id: "consult",
      kind: "speak-to-npc",
      npcId: "sunniva",
      description: "Speak with Sunniva about ashcap mushrooms.",
    },
    {
      id: "ashcap",
      kind: "gather-items",
      activityId: "gather-ashcap",
      itemId: "ashcap",
      quantity: 20,
      nodeId: "ashenfields-cinderbloom-hollow",
      description: "Gather 20 ashcap mushrooms at Cinderbloom Hollow.",
    },
    {
      id: "stews",
      kind: "produce-items",
      activityId: "cook-ashcap-hunter-stew",
      itemId: "ashcap-hunter-stew",
      quantity: 10,
      description: "Cook 10 Ashcap Hunter Stews.",
    },
    {
      id: "meal",
      kind: "deliver-items",
      items: [{ itemId: "ashcap-hunter-stew", quantity: 10 }],
      description: "Deliver 10 Ashcap Hunter Stews to Signy.",
    },
  ],
  stages: [
    {
      id: "consulting",
      title: "Learning from Sunniva",
      objectiveIds: ["consult"],
      guidance:
        "Speak with Sunniva at Cinderbloom Hollow to learn about ashcap mushrooms.",
    },
    {
      id: "ashcap",
      title: "Life Among the Ashes",
      objectiveIds: ["ashcap"],
      guidance: "Gather twenty ashcap mushrooms at Cinderbloom Hollow.",
    },
    {
      id: "prepare",
      title: "Preparing the Local Delicacy",
      objectiveIds: ["stews"],
      guidance:
        "Cook ten Ashcap Hunter Stews using ashcaps, cooked bear meat and bread. Reykdal has a hearth.",
    },
    {
      id: "meal",
      title: "Feed the Hearth",
      objectiveIds: ["meal"],
      guidance: "Deliver ten Ashcap Hunter Stews to Signy in Reykdal.",
    },
  ],
  journal: [
    "Speak with Sunniva at Cinderbloom Hollow to learn about ashcap mushrooms.",
    "Gather twenty ashcap mushrooms at Cinderbloom Hollow.",
    "Cook ten Ashcap Hunter Stews using ashcaps, cooked bear meat and bread. Reykdal has a hearth.",
    "Deliver ten Ashcap Hunter Stews to Signy in Reykdal.",
  ],
  rewards: {
    coins: 18_000,
    experience: [
      { skillId: "foraging", amount: 4_000 },
      { skillId: "cooking", amount: 4_000 },
    ],
  },
} satisfies QuestDefinition;
