import type { DialogueDefinition } from "@glodvaka/domain";

export const alvaDialogue = {
  entryNodeId: "greeting",
  nodes: {
    greeting: {
      text: "A familiar mark in an unfamiliar place is always worth a second look.",
      choices: [
        {
          text: "What are you studying?",
          nextNodeId: "conversation",
        },
      ],
    },
    conversation: {
      text: "Rannveig in Muspelgard has described marks strikingly similar to those found here. Vidar in Goldvale may have another piece of the puzzle.",
      choices: [],
    },
  },
} satisfies DialogueDefinition;
