import { type QuestDefinition, QuestWeight } from "@glodvaka/domain";
import { gatherWheat } from "../../activities/gathering/foraging/gather-wheat";
import { bakeBread } from "../../activities/production/cooking/bake-bread";
import { millFlour } from "../../activities/production/cooking/mill-flour";
import { bread } from "../../items/bread";
import { flour } from "../../items/flour";
import { wheat } from "../../items/wheat";
import { eldenvik } from "../../world/goldvale/locations/eldenvik";

export const theFirstHearth = {
  id: "the-first-hearth",
  name: "The First Hearth",
  description:
    "Help Astrid prepare food for the inhabitants and travellers of Eldenvik.",
  questPoints: QuestWeight.Minor,
  startNpcId: "astrid",
  completionNpcId: "astrid",
  objectives: [
    {
      id: "gather-wheat",
      kind: "gather-items",
      description: "Gather 100 bales of wheat at Sunfield Farm.",
      activityId: gatherWheat.id,
      itemId: wheat.id,
      quantity: 100,
    },
    {
      id: "mill-flour",
      kind: "produce-items",
      description: "Mill 25 flour in Sunmead.",
      activityId: millFlour.id,
      itemId: flour.id,
      quantity: 25,
    },
    {
      id: "bake-bread",
      kind: "produce-items",
      description: "Bake 50 loaves of bread at the hearth of Eldenvik.",
      activityId: bakeBread.id,
      itemId: bread.id,
      nodeId: eldenvik.id,
      quantity: 50,
    },
    {
      id: "deliver-bread",
      kind: "deliver-items",
      description: "Bring 30 loaves of bread to Astrid.",
      items: [{ itemId: bread.id, quantity: 30 }],
    },
  ],
  stages: [
    {
      id: "making-bread",
      title: "Preparing bread for the village",
      objectiveIds: ["gather-wheat", "mill-flour", "bake-bread"],
      guidance:
        "Gather 100 wheat at Sunfield Farm, mill 25 flour in Sunmead and bake 50 loaves in Eldenvik. Bread requires Cooking level 3.",
    },
    {
      id: "feed-the-hearth",
      title: "Feed the hearth",
      objectiveIds: ["deliver-bread"],
    },
  ],
  journal: [
    "Gather 100 wheat at Sunfield Farm.",
    "Mill 25 flour in Sunmead.",
    "Bake 50 bread in Eldenvik.",
    "Bring 30 bread to Astrid; keep the remaining loaves.",
  ],
  rewards: {
    coins: 500,
    experience: [{ skillId: "cooking", amount: 250 }],
  },
} satisfies QuestDefinition;
