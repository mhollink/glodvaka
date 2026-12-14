import type { DialogueDefinition } from "@glodvaka/domain";

export const eydunDialogue = {
  entryNodeId: "greeting",
  nodes: {
    greeting: {
      text: "Out here, ordinary supplies are more precious than grand treasures.",
      choices: [
        {
          text: "What do settlers need?",
          nextNodeId: "conversation",
        },
      ],
    },
    conversation: {
      text: "Food and dependable equipment. The local materials may be valuable, but nobody can eat an ingot when the stores run low.",
      choices: [],
    },
  },
} satisfies DialogueDefinition;
