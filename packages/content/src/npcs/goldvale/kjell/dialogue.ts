import type { DialogueDefinition } from "@glodvaka/domain";

export const kjellDialogue = {
  entryNodeId: "greeting",
  nodes: {
    greeting: {
      text: "See that colour in the rock? That is worth paying attention to.",
      choices: [
        {
          text: "What should a new miner know?",
          nextNodeId: "conversation",
        },
      ],
    },
    conversation: {
      text: "Learn the common ores first. A reliable pickaxe and a little patience will serve you better than chasing every shining stone.",
      choices: [],
    },
  },
} satisfies DialogueDefinition;
