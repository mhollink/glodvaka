import type { QuestDefinition } from "@glodvaka/domain";

export const aMastersMeasure = {
  id: "a-masters-measure",
  name: "A Master's Measure",
  description:
    "Demonstrate the techniques Gunnar and Torsten learned from their old master.",
  startNpcId: "gunnar",
  completionNpcId: "gunnar",
  requirements: [
    {
      kind: "quest-status",
      questId: "the-weight-of-iron",
      status: "completed",
    },
    { kind: "skill-level", skillId: "smithing", level: 31 },
  ],
  objectives: [
    {
      id: "steel",
      kind: "produce-items",
      activityId: "melt-steel-ingots",
      itemId: "steel-ingot",
      quantity: 12,
      description: "Smelt 12 steel ingots.",
    },
    {
      id: "blade",
      kind: "produce-items",
      activityId: "smith-steel-sword",
      itemId: "steel-sword",
      quantity: 1,
      description: "Forge a steel sword.",
    },
  ],
  stages: [
    {
      id: "steel",
      title: "The alloy",
      objectiveIds: ["steel"],
      guidance:
        "Smelt steel at a forge with iron ore and coal; Smithing level 30 is required.",
    },
    {
      id: "blade",
      title: "A blade of steel",
      objectiveIds: ["blade"],
      guidance: "Forge a steel sword when you meet its recipe requirement.",
    },
  ],
  journal: ["Smelt 12 steel ingots.", "Forge a steel sword."],
  rewards: {
    coins: 20_000,
    experience: [{ skillId: "smithing", amount: 4_000 }],
  },
} satisfies QuestDefinition;
