import type { DialogueDefinition } from "@glodvaka/domain";

export const svalaDialogue = {
  entryNodeId: "greeting",
  nodes: {
    greeting: {
      text: "A tree can be stronger than it looks, or weaker than you hope.",
      choices: [
        {
          text: "What interests you about ironwood?",
          nextNodeId: "conversation",
        },
      ],
    },
    conversation: {
      text: "Its grain makes it unlike the timber most people first learn to work. Sigrid in Greenhollow would enjoy studying a good sample.",
      choices: [],
    },
  },
} satisfies DialogueDefinition;
