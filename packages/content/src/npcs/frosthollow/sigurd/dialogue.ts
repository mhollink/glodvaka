import type { DialogueDefinition } from "@glodvaka/domain";

export const sigurdDialogue = {
  entryNodeId: "greeting",
  nodes: {
    greeting: {
      text: "The mountain will still be there tomorrow. No need to hurry into trouble.",
      choices: [
        {
          text: "Which places should I avoid?",
          nextNodeId: "conversation",
        },
      ],
    },
    conversation: {
      text: "Winterfang Cavern has a poor reputation, and the old stories about Jotun's Rest are enough to keep me away from it.",
      choices: [],
    },
  },
} satisfies DialogueDefinition;
