import type { DialogueDefinition } from "@glodvaka/domain";

export const hrothgarDialogue = {
  entryNodeId: "greeting",
  nodes: {
    greeting: {
      text: "I stay out here. The dead have enough company beneath those stones.",
      choices: [
        {
          text: "Why do you watch the barrow?",
          nextNodeId: "conversation",
        },
      ],
    },
    conversation: {
      text: "My family once tended offerings here. Now I watch for signs of unrest, and tell Vidar what I see when he comes asking questions.",
      choices: [],
    },
  },
} satisfies DialogueDefinition;
