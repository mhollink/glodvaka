import type { DialogueDefinition } from "@glodvaka/domain";

export const sunnivaDialogue = {
  entryNodeId: "greeting",
  nodes: {
    greeting: {
      text: "Life finds a foothold in places that look entirely inhospitable.",
      choices: [
        {
          text: "What are you studying?",
          nextNodeId: "conversation",
        },
      ],
    },
    conversation: {
      text: "The growths that survive among the cinders. Hervor knows where to look for them, and I try to understand why they grow there.",
      choices: [],
    },
  },
} satisfies DialogueDefinition;
