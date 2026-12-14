import type { DialogueDefinition } from "@glodvaka/domain";

export const ingaDialogue = {
  entryNodeId: "greeting",
  nodes: {
    greeting: {
      text: "There is always room for another loaf by the fire.",
      choices: [
        {
          text: "Where do you get your flour?",
          nextNodeId: "conversation",
        },
      ],
    },
    conversation: {
      text: "Bodil mills the grain in Sunmead. Good bread begins long before it reaches the hearth.",
      choices: [],
    },
  },
} satisfies DialogueDefinition;
