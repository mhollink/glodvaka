import { type QuestDefinition, QuestWeight } from "@glodvaka/domain";
import { gatherElderberries } from "../../activities/gathering/foraging/gather-elderberries";
import { cookBreamOnHearthbread } from "../../activities/production/cooking/cook-bream-on-hearthbread";
import { breamOnHeartbread } from "../../items/bream-on-heartbread";
import { elderberries } from "../../items/elderberries";
import { eldenvik } from "../../world/goldvale/locations/eldenvik";
import { sunmeadMeadows } from "../../world/goldvale/sites/sunmead-meadows";
import { minimalSkillLevel, questComplete } from "../quest-start-requirements";
import { aFishermansTale } from "./005-a-fishermans-tale";

export const moreThanMorsel = {
  id: "more-than-a-morsel",
  name: "More Than a Morsel",
  description:
    "Learn a retired adventurer's recipe for making the most of Goldvale's food before venturing farther afield.",
  questPoints: QuestWeight.Minor,
  startNpcId: "bjarne",
  completionNpcId: "bjarne",
  requirements: [
    questComplete(aFishermansTale),
    minimalSkillLevel("cooking", 12),
    minimalSkillLevel("foraging", 5),
  ],
  objectives: [
    {
      id: "gather-berries",
      kind: "gather-items",
      description: "Gather 20 elderberries in Sunmead Meadow.",
      activityId: gatherElderberries.id,
      nodeId: sunmeadMeadows.id,
      itemId: elderberries.id,
      quantity: 20,
    },
    {
      id: "prepare-meals",
      kind: "produce-items",
      description: "Prepare 10 servings of Bream on Hearthbread in Eldenvik.",
      activityId: cookBreamOnHearthbread.id,
      nodeId: eldenvik.id,
      itemId: breamOnHeartbread.id,
      quantity: 10,
    },
  ],
  stages: [
    {
      id: "a-taste-of-the-wild",
      title: "Something from the hedgerow",
      objectiveIds: ["gather-berries"],
      guidance:
        "Gather elderberries in Sunmead Meadow. Embla can tell you about the local berries.",
    },
    {
      id: "a-proper-meal",
      title: "Make the most of your provisions",
      objectiveIds: ["prepare-meals"],
      guidance:
        "Prepare ten meals at Eldenvik's hearth. Each requires one cooked bream, one bread and two elderberries. Use the ingredients you already have or make more. You can work in batches and keep all the meals.",
    },
  ],
  journal: [
    "Gather 20 elderberries in Sunmead Meadow.",
    "Prepare 10 servings of Bream on Hearthbread at Eldenvik's hearth.",
    "Speak with Bjarne in Eldenvik and keep the meals for your travels.",
  ],
  rewards: {
    coins: 2_500,
    experience: [{ skillId: "cooking", amount: 775 }],
  },
} satisfies QuestDefinition;
