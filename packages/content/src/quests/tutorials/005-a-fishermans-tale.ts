import { type QuestDefinition, QuestWeight } from "@glodvaka/domain";
import { catchBream } from "../../activities/gathering/fishing/catch-bream";
import { cookBream } from "../../activities/production/cooking/cook-bream";
import { cookedBream } from "../../items/cooked-bream";
import { rawBream } from "../../items/raw-bream";
import { minimalSkillLevel } from "../quest-start-requirements";

export const aFishermansTale = {
  id: "a-fishermans-tale",
  name: "A Fisherman's Tale",
  description: "Discover a dependable source of food in the Elden River.",
  questPoints: QuestWeight.Minor,
  startNpcId: "leif",
  completionNpcId: "leif",
  requirements: [minimalSkillLevel("cooking", 5)],
  objectives: [
    {
      id: "catch",
      kind: "gather-items",
      activityId: catchBream.id,
      itemId: rawBream.id,
      quantity: 20,
      description: "Catch 20 bream.",
    },
    {
      id: "cook",
      kind: "produce-items",
      activityId: cookBream.id,
      itemId: cookedBream.id,
      quantity: 20,
      description: "Cook 20 bream.",
    },
  ],
  stages: [
    {
      id: "catch",
      title: "Cast a line",
      objectiveIds: ["catch"],
      guidance:
        "Equip Leif's old rod at a bank, then fish for bream at the Elden River.",
    },
    {
      id: "cook",
      title: "A meal for the road",
      objectiveIds: ["cook"],
      guidance:
        "Cook the bream at a hearth. Train Cooking to level 5 if needed.",
    },
  ],
  journal: [
    "Equip the old rod from Leif at a bank.",
    "Catch 20 bream in the Elden River.",
    "Cook 20 bream at a hearth; keep the food.",
  ],
  rewards: {
    items: [{ itemId: "old-rod", quantity: 1, givenDuringQuest: true }],
    experience: [
      { skillId: "fishing", amount: 270 },
      { skillId: "cooking", amount: 300 },
    ],
  },
} satisfies QuestDefinition;
