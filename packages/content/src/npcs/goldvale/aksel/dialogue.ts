import type { DialogueDefinition } from "@glodvaka/domain";

export const akselDialogue = {
  entryNodeId: "greeting",
  nodes: {
    greeting: {
      text: "The woods are never truly quiet if you know what to listen for.",
      choices: [
        {
          text: "What do you listen for?",
          nextNodeId: "conversation",
        },
      ],
    },
    conversation: {
      text: "Birds, branches and changes in the wind. When everything falls silent at once, I tend to head back towards Greenhollow.",
      choices: [],
    },
  },
} satisfies DialogueDefinition;
