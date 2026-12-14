import type { DialogueDefinition } from "@glodvaka/domain";

export const rurikDialogue = {
  entryNodeId: "greeting",
  nodes: {
    greeting: {
      text: "Every old wall is a question somebody forgot to answer.",
      choices: [
        {
          text: "What are you investigating?",
          nextNodeId: "conversation",
        },
      ],
    },
    conversation: {
      text: "The stonework around the Forgotten Forge is unlike anything our smiths build today. I suspect its builders understood techniques we have lost.",
      choices: [],
    },
  },
} satisfies DialogueDefinition;
