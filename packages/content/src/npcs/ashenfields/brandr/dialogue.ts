import type { DialogueDefinition } from "@glodvaka/domain";

export const brandrDialogue = {
  entryNodeId: "greeting",
  nodes: {
    greeting: {
      text: "There is always a better way to join two troublesome pieces together.",
      choices: [
        {
          text: "Do you know Eirik?",
          nextNodeId: "conversation",
        },
      ],
    },
    conversation: {
      text: "We have exchanged ideas for years. He insists that a simple tool is best; I insist that simplicity is worth pursuing even when the design is difficult.",
      choices: [],
    },
  },
} satisfies DialogueDefinition;
