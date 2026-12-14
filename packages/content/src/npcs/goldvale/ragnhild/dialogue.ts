import type { DialogueDefinition } from "@glodvaka/domain";

export const ragnhildDialogue = {
  entryNodeId: "greeting",
  nodes: {
    greeting: {
      text: "Torsten says I should listen to the hammer instead of talking over it.",
      choices: [
        {
          text: "How is your training going?",
          nextNodeId: "conversation",
        },
      ],
    },
    conversation: {
      text: "Better than last winter. I can tell when a piece is ready by the way it rings, though he still checks my work.",
      choices: [],
    },
  },
} satisfies DialogueDefinition;
