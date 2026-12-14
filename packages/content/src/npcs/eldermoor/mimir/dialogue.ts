import type { DialogueDefinition } from "@glodvaka/domain";

export const mimirDialogue = {
  entryNodeId: "greeting",
  nodes: {
    greeting: {
      text: "Not every stone that catches the light deserves to be carried home.",
      choices: [
        {
          text: "What makes a stone interesting?",
          nextNodeId: "conversation",
        },
      ],
    },
    conversation: {
      text: "Its structure, colour and where it was found. A gem can tell a story before anybody cuts or polishes it.",
      choices: [],
    },
  },
} satisfies DialogueDefinition;
