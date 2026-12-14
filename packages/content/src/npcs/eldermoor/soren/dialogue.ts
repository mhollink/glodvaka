import type { DialogueDefinition } from "@glodvaka/domain";

export const sorenDialogue = {
  entryNodeId: "greeting",
  nodes: {
    greeting: {
      text: "You have come a long way to find an old man and a few trees.",
      choices: [
        {
          text: "Have you lived here long?",
          nextNodeId: "conversation",
        },
      ],
    },
    conversation: {
      text: "Long enough to remember paths that no longer exist. People speak as though Eldermoor has always looked this way. The forest remembers otherwise.",
      choices: [],
    },
  },
} satisfies DialogueDefinition;
