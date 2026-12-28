import { type QuestDefinition, QuestWeight } from "@glodvaka/domain";
import { minimalSkillLevel } from "../quest-start-requirements";
import { tutorialCompleted } from "../tutorials";

export const aKnotAcrossTheSea = {
  id: "a-knot-across-the-sea",
  name: "A Knot Across the Sea",
  description:
    "Learn what distinguishes coastal fishing from the rivers of Goldvale.",
  questPoints: QuestWeight.Minor,
  startNpcId: "bergit",
  completionNpcId: "bergit",
  requirements: [tutorialCompleted(), minimalSkillLevel("fishing", 30)],
  objectives: [
    {
      id: "catch-1",
      kind: "gather-items",
      activityId: "catch-herring",
      itemId: "raw-herring",
      quantity: 30,
      nodeId: "westshore-greywater-coast",
      description: "Catch 30 herring at Greywater Coast.",
    },
    {
      id: "catch-2",
      kind: "gather-items",
      activityId: "catch-cod",
      itemId: "raw-cod",
      quantity: 20,
      nodeId: "westshore-greywater-coast",
      description: "Catch 20 cod at Greywater Coast.",
    },
    {
      id: "market",
      kind: "deliver-items",
      items: [
        { itemId: "raw-herring", quantity: 10 },
        { itemId: "raw-cod", quantity: 10 },
      ],
      description: "Deliver 10 raw herring and 10 raw cod to Bergit.",
    },
  ],
  stages: [
    {
      id: "catch",
      title: "Coastal Catches",
      objectiveIds: ["catch-1", "catch-2"],
      guidance: "Fish for thirty herring and twenty cod at Greywater Coast.",
    },
    {
      id: "market",
      title: "For the Fishmonger",
      objectiveIds: ["market"],
      guidance:
        "Bring ten raw herring and ten raw cod to Bergit in Fiskeby. Keep the remaining fish.",
    },
  ],
  journal: [
    "Fish for thirty herring and twenty cod at Greywater Coast.",
    "Bring ten raw herring and ten raw cod to Bergit in Fiskeby. Keep the remaining fish.",
  ],
  rewards: {
    coins: 6_500,
    experience: [{ skillId: "fishing", amount: 3_000 }],
  },
} satisfies QuestDefinition;
