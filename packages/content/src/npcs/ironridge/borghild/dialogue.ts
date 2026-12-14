import type { DialogueDefinition } from "@glodvaka/domain";

export const borghildDialogue = {
  entryNodeId: "greeting",
  nodes: {
    greeting: {
      text: "The smoke will tell you when the fire is wrong.",
      choices: [
        {
          text: "Why burn wood this way?",
          nextNodeId: "conversation",
        },
      ],
    },
    conversation: {
      text: "Wood can be put to better use than simply throwing it on a fire. The trick is knowing when to stop the burning.",
      choices: [],
    },
  },
} satisfies DialogueDefinition;
