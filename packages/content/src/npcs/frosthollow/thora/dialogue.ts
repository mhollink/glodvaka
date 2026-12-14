import type { DialogueDefinition } from "@glodvaka/domain";

export const thoraDialogue = {
  entryNodeId: "greeting",
  nodes: {
    greeting: {
      text: "A warm meal does more for a traveller than a hundred fine speeches.",
      choices: [
        {
          text: "How do you manage in winter?",
          nextNodeId: "conversation",
        },
      ],
    },
    conversation: {
      text: "We use what we have and waste as little as possible. Skeldvik's preserved fish has carried us through many lean weeks.",
      choices: [],
    },
  },
} satisfies DialogueDefinition;
