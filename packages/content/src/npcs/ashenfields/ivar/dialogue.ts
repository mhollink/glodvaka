import type { DialogueDefinition } from "@glodvaka/domain";

export const ivarDialogue = {
  entryNodeId: "greeting",
  nodes: {
    greeting: {
      text: "The southern fires have taught me more than any master could.",
      choices: [
        {
          text: "What makes these metals unusual?",
          nextNodeId: "conversation",
        },
      ],
    },
    conversation: {
      text: "They demand care and judgement, just as ordinary metals do, but they leave even less room for mistakes. Gunnar would enjoy the challenge.",
      choices: [],
    },
  },
} satisfies DialogueDefinition;
