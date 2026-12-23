import type { QuestDefinition } from "@glodvaka/domain";
import { catchBream } from "../../activities/gathering/fishing/catch-bream";
import { cookBream } from "../../activities/production/cooking/cook-bream";
import { cookedBream } from "../../items/cooked-bream";
import { rawBream } from "../../items/raw-bream";
import { minimalSkillLevel, questComplete } from "../quest-start-requirements";
import { toolsOfTheTrade } from "./003-tools-of-the-trade";

export const aFishermansTale = {
  id: "a-fishermans-tale",
  name: "A Fisherman's Tale",
  description: "Discover a dependable source of food in the Elden River.",
  startNpcId: "leif",
  completionNpcId: "leif",
  requirements: [
    questComplete(toolsOfTheTrade),
    minimalSkillLevel("cooking", 5),
  ],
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
      guidance: "Fish for bream at the Elden River.",
    },
    {
      id: "cook",
      title: "A meal for the road",
      objectiveIds: ["cook"],
      guidance:
        "Cook the bream at a hearth. Train Cooking to level 5 if needed.",
    },
  ],
  journal: ["Catch 20 bream.", "Cook 20 bream."],
  rewards: {
    experience: [
      { skillId: "fishing", amount: 270 },
      { skillId: "cooking", amount: 300 },
    ],
  },
} satisfies QuestDefinition;
