import type { DialogueDefinition } from "@glodvaka/domain";

export const magnusDialogue = {
  entryNodeId: "greeting",
  nodes: {
    greeting: {
      text: "The sea has a long memory and a short temper.",
      choices: [
        {
          text: "Have you sailed beyond Westshore?",
          nextNodeId: "conversation",
        },
      ],
    },
    conversation: {
      text: "Far enough to see strange coastlines, though not far enough to call myself an explorer. Runa in Havngard collects those stories.",
      choices: [],
    },
  },
} satisfies DialogueDefinition;
