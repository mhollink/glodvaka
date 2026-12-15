import type { QuestDefinition } from "@glodvaka/domain";

export const aKnotAcrossTheSea = {
  id: "a-knot-across-the-sea",
  name: "A Knot Across the Sea",
  description:
    "Learn what distinguishes coastal fishing from the rivers of Goldvale.",
  startNpcId: "bergit",
  completionNpcId: "bergit",
  requirements: [
    { kind: "quest-status", questId: "a-fishermans-tale", status: "completed" },
    { kind: "skill-level", skillId: "fishing", level: 30 },
  ],
  objectives: [
    {
      id: "catch-1",
      kind: "gather-items",
      activityId: "catch-herring",
      itemId: "raw-herring",
      quantity: 30,
      description: "Catch 30 herring.",
      nodeId: "westshore-greywater-coast",
    },
    {
      id: "catch-2",
      kind: "gather-items",
      activityId: "catch-cod",
      itemId: "raw-cod",
      quantity: 20,
      description: "Catch 20 cod.",
      nodeId: "westshore-greywater-coast",
    },
    {
      id: "market",
      kind: "deliver-items",
      items: [
        { itemId: "raw-herring", quantity: 10 },
        { itemId: "raw-cod", quantity: 10 },
      ],
      description: "Deliver 10 raw herring and 10 raw cod.",
    },
  ],
  stages: [
    {
      id: "catch",
      title: "Coastal catches",
      objectiveIds: ["catch-1", "catch-2"],
      guidance: "Fish for herring and cod at Greywater Coast.",
    },
    {
      id: "market",
      title: "For the fishmonger",
      objectiveIds: ["market"],
      guidance: "Bring ten raw herring and ten raw cod to Bergit in Fiskeby.",
    },
  ],
  journal: [
    "Catch 30 herring.",
    "Catch 20 cod.",
    "Deliver 10 raw herring and 10 raw cod.",
  ],
  rewards: {
    coins: 11_000,
    experience: [{ skillId: "fishing", amount: 3_600 }],
  },
} satisfies QuestDefinition;
