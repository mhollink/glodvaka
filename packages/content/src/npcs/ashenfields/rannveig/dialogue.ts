import type { DialogueDefinition } from "@glodvaka/domain";

export const rannveigDialogue = {
  entryNodeId: "greeting",
  nodes: {
    greeting: {
      text: "A mark made in haste can be mistaken for an entirely different one.",
      choices: [
        {
          text: "What marks interest you?",
          nextNodeId: "conversation",
        },
      ],
    },
    conversation: {
      text: "Alva in Eldermoor has found patterns like those I see on southern relics. I wonder whether they were once part of a shared craft.",
      choices: [],
    },
  },
} satisfies DialogueDefinition;
