import type { DialogueDefinition } from "@glodvaka/domain";

export const rolfDialogue = {
  entryNodeId: "greeting",
  nodes: {
    greeting: {
      text: "The sea does not reward a fisherman for boasting.",
      choices: [
        {
          text: "Do you know Leif?",
          nextNodeId: "conversation",
        },
      ],
    },
    conversation: {
      text: "We used to fish these waters together. He chose the quiet rivers of Goldvale, and I chose to stay where the waves keep me company.",
      choices: [],
    },
  },
} satisfies DialogueDefinition;
