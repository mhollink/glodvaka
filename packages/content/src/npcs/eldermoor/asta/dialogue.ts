import type { DialogueDefinition } from "@glodvaka/domain";

export const astaDialogue = {
  entryNodeId: "greeting",
  nodes: {
    greeting: {
      text: "Even the ripples seem reluctant to disturb this place.",
      choices: [
        {
          text: "What do you like about Stillwater?",
          nextNodeId: "conversation",
        },
      ],
    },
    conversation: {
      text: "The peace, mostly. The old stories make Eldermoor sound mysterious, but sometimes a quiet stretch of water is simply a quiet stretch of water.",
      choices: [],
    },
  },
} satisfies DialogueDefinition;
