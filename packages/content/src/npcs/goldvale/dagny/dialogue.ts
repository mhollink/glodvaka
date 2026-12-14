import type { DialogueDefinition } from "@glodvaka/domain";

export const dagnyDialogue = {
  entryNodeId: "greeting",
  nodes: {
    greeting: {
      text: "Mind the grain. Even the finest log can yield a crooked plank.",
      choices: [
        {
          text: "What makes good timber?",
          nextNodeId: "conversation",
        },
      ],
    },
    conversation: {
      text: "Each tree grows differently. Sigrid knows which woods suit handles and which are better left for other work.",
      choices: [],
    },
  },
} satisfies DialogueDefinition;
