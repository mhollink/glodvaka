import type { DialogueDefinition } from "@glodvaka/domain";

export const fenjaDialogue = {
  entryNodeId: "greeting",
  nodes: {
    greeting: {
      text: "The wind bends these trees in ways you will not see inland.",
      choices: [
        {
          text: "What do you use the wood for?",
          nextNodeId: "conversation",
        },
      ],
    },
    conversation: {
      text: "Whatever suits the grain. Eskil has taught me to keep an eye out for pieces that might be useful to a shipwright.",
      choices: [],
    },
  },
} satisfies DialogueDefinition;
