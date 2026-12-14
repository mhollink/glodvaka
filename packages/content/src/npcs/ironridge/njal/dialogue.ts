import type { DialogueDefinition } from "@glodvaka/domain";

export const njalDialogue = {
  entryNodeId: "greeting",
  nodes: {
    greeting: {
      text: "I am not going back down there. Not until someone knows what we uncovered.",
      choices: [
        {
          text: "What happened in the mine?",
          nextNodeId: "conversation",
        },
      ],
    },
    conversation: {
      text: "The rock gave way into an older passage. We heard something moving beyond it, and I was the last to make it back outside.",
      choices: [],
    },
  },
} satisfies DialogueDefinition;
