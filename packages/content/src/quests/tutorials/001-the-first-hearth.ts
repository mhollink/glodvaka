import type { QuestDefinition } from "@glodvaka/domain";
import { gatherWheat } from "../../activities/gathering/foraging/gather-wheat";
import { bakeBread } from "../../activities/production/cooking/bake-bread";
import { millFlour } from "../../activities/production/cooking/mill-flour";
import { bread } from "../../items/bread";
import { flour } from "../../items/flour";
import { wheat } from "../../items/wheat";
import { astrid } from "../../npcs/goldvale/astrid/npc";
import { eldenvik } from "../../world/goldvale/locations/eldenvik";

export const theFirstHearth = {
  id: "the-first-hearth",
  name: "The First Hearth",
  description:
    "Help Astrid prepare food for the inhabitants and travellers of Eldenvik.",
  startNpcId: astrid.id,
  completionNpcId: astrid.id,
  objectives: [
    {
      id: "gather-wheat",
      kind: "gather-items",
      description: "Gather 100 bales of wheat",
      activityId: gatherWheat.id,
      itemId: wheat.id,
      quantity: 100,
    },
    {
      id: "mill-flour",
      kind: "produce-items",
      description: "Mill the gathered wheat into flour",
      activityId: millFlour.id,
      itemId: flour.id,
      quantity: 25,
    },
    {
      id: "bake-bread",
      kind: "produce-items",
      description: "Bake bread at the hearth of Eldenvik",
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
        "Gather wheat at Sunfield Farm, mill flour in Sunmead and bake bread in Eldenvik. ",
    },
    {
      id: "feed-the-hearth",
      title: "Feed the hearth",
      objectiveIds: ["deliver-bread"],
    },
  ],
  journal: [
    "Bring 30 bread to Astrid in Eldenvik.",
    "Bring 30 bread to Astrid in Eldenvik.",
    "Bring 30 bread to Astrid in Eldenvik.",
  ],
  rewards: {
    coins: 1_000,
    experience: [{ skillId: "cooking", amount: 200 }],
  },
} satisfies QuestDefinition;
