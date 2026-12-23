import type { DialogueDefinition } from "@glodvaka/domain";

export const brynjaDialogue = {
  entryNodeId: "greeting",
  nodes: {
    greeting: {
      text: "The best work is the sort nobody notices until it breaks.",
      choices: [
        {
          text: "What do you make?",
          nextNodeId: "conversation",
        },
      ],
    },
    conversation: {
      text: "Handles, fittings and little things that keep larger tools together. Eirikr takes great pride in the finished tools; I take pride in the parts.",
      choices: [],
    },
  },
} satisfies DialogueDefinition;
