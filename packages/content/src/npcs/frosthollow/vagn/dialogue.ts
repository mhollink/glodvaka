import type { DialogueDefinition } from "@glodvaka/domain";

export const vagnDialogue = {
  entryNodeId: "greeting",
  nodes: {
    greeting: {
      text: "At least the wind cannot follow me into the mine.",
      choices: [
        {
          text: "Do you enjoy mining here?",
          nextNodeId: "conversation",
        },
      ],
    },
    conversation: {
      text: "Enjoy is a strong word. It is honest work, and the forge in Vintergard gives us good reason to keep at it.",
      choices: [],
    },
  },
} satisfies DialogueDefinition;
