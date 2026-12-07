import type { QuestDefinition } from "@glodvaka/domain";

export const toolsOfTheTrade = {
  id: "tools-of-the-trade",
  name: "Tools of the Trade",
  description:
    "Learn the crafts behind a reliable pair of gathering tools with Eirik's guidance.",
  startNpcId: "eirik",
  completionNpcId: "eirik",
  objectives: [
    {
      id: "craft-handles",
      kind: "produce-items",
      description: "Create 2 birch tool handles.",
      activityId: "craft-birch-handle",
      itemId: "birch-handle",
      quantity: 2,
    },
    {
      id: "make-brass",
      kind: "produce-items",
      description: "Smith 4 brass ingots.",
      activityId: "melt-brass-ingots",
      itemId: "brass-ingot",
      quantity: 4,
    },
    {
      id: "make-pickaxe",
      kind: "produce-items",
      description: "Create a Brass Pickaxe.",
      activityId: "smith-brass-pickaxe",
      itemId: "brass-pickaxe",
      quantity: 1,
    },
    {
      id: "make-hatchet",
      kind: "produce-items",
      description: "Create a Brass Hatchet.",
      activityId: "smith-brass-axe",
      itemId: "brass-axe",
      quantity: 1,
    },
  ],
  stages: [
    {
      id: "handles",
      title: "Preparing the handles",
      objectiveIds: ["craft-handles"],
      guidance:
        "Cut birch logs, saw them into planks in Greenhollow and shape two handles at Oakridge's workshop.",
    },
    {
      id: "metal",
      title: "Working the metal",
      objectiveIds: ["make-brass"],
      guidance:
        "Mine copper and zinc, then smelt brass at Riverbend's forge. You need two copper and one zinc per ingot.",
    },
    {
      id: "tools",
      title: "Forging your tools",
      objectiveIds: ["make-pickaxe", "make-hatchet"],
      guidance:
        "Forge both tools using the handles and ingots. Smelt extra ingots if you still need Smithing level 3. " +
        "Both tools are yours to keep.",
    },
  ],
  journal: ["Craft two birch handles, four brass ingots and both brass tools."],
  rewards: {
    coins: 500,
    experience: [
      { skillId: "woodworking", amount: 100 },
      { skillId: "smithing", amount: 100 },
    ],
  },
} satisfies QuestDefinition;
