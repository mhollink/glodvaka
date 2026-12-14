import type { DialogueDefinition } from "@glodvaka/domain";

export const styrDialogue = {
  entryNodeId: "greeting",
  nodes: {
    greeting: {
      text: "The mountain grows more than stone, if you look beyond the mines.",
      choices: [
        {
          text: "Who uses your timber?",
          nextNodeId: "conversation",
        },
      ],
    },
    conversation: {
      text: "The craftsmen need it, and the miners are always in need of sturdy material. Ironridge would struggle without its woods.",
      choices: [],
    },
  },
} satisfies DialogueDefinition;
