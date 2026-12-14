import type { DialogueDefinition } from "@glodvaka/domain";

export const eskilDialogue = {
  entryNodeId: "greeting",
  nodes: {
    greeting: {
      text: "A sound vessel begins long before the first plank is fitted.",
      choices: [
        {
          text: "Why choose your own trees?",
          nextNodeId: "conversation",
        },
      ],
    },
    conversation: {
      text: "I need to know how the wood has grown. A merchant can tell me its price, but not always whether I would trust it at sea.",
      choices: [],
    },
  },
} satisfies DialogueDefinition;
