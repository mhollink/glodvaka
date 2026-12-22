import type { QuestDefinition } from "@glodvaka/domain";

export const aShieldForTheRoad = {
  id: "a-shield-for-the-road",
  name: "A Shield for the Road",
  description:
    "Learn to make your own weapon, helmet and shield before testing them in the field.",
  startNpcId: "torsten",
  completionNpcId: "torsten",
  requirements: [
    {
      kind: "quest-status",
      questId: "tools-of-the-trade",
      status: "completed",
    },
    { kind: "skill-level", skillId: "smithing", level: 4 },
    { kind: "skill-level", skillId: "woodworking", level: 5 },
  ],
  objectives: [
    {
      id: "forge-1",
      kind: "produce-items",
      activityId: "smith-brass-sword",
      itemId: "brass-sword",
      quantity: 1,
      description: "Forge a brass sword.",
    },
    {
      id: "forge-2",
      kind: "produce-items",
      activityId: "smith-brass-helmet",
      itemId: "brass-helmet",
      quantity: 1,
      description: "Forge a brass open helm.",
    },
    {
      id: "shield",
      kind: "produce-items",
      activityId: "craft-birch-shield",
      itemId: "birch-shield",
      quantity: 1,
      description: "Craft a birch shield.",
    },
    {
      id: "practice",
      kind: "kill-monsters",
      monsterId: "chicken",
      quantity: 10,
      description: "Defeat 10 chickens.",
    },
  ],
  stages: [
    {
      id: "forge",
      title: "At the anvil",
      objectiveIds: ["forge-1", "forge-2"],
      guidance:
        "Use Riverbend's forge. Brass swords require Smithing 2 and open helms require Smithing 4.",
    },
    {
      id: "shield",
      title: "A shield of your own",
      objectiveIds: ["shield"],
      guidance:
        "Saw birch planks and craft the shield at Oakridge's workshop (Woodworking 5).",
    },
    {
      id: "practice",
      title: "First sparring",
      objectiveIds: ["practice"],
      guidance:
        "Equip at a bank if you meet the equipment requirements, then fight chickens at Sunfield Farm.",
    },
  ],
  journal: [
    "Forge a brass sword.",
    "Forge a brass open helm.",
    "Craft a birch shield.",
    "Defeat 10 chickens.",
  ],
  rewards: {
    coins: 1_500,
    experience: [
      { skillId: "smithing", amount: 450 },
      { skillId: "woodworking", amount: 300 },
      { skillId: "defense", amount: 225 },
    ],
  },
} satisfies QuestDefinition;
