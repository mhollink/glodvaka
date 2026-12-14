import type { DialogueDefinition } from "@glodvaka/domain";

export const unnDialogue = {
  entryNodeId: "greeting",
  nodes: {
    greeting: {
      text: "A quiet morning by the fjord is worth the cold fingers.",
      choices: [
        {
          text: "What is fishing like here?",
          nextNodeId: "conversation",
        },
      ],
    },
    conversation: {
      text: "The cold changes everything. You learn to wait, and to appreciate the hearth when the day's work is finished.",
      choices: [],
    },
  },
} satisfies DialogueDefinition;
