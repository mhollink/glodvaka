import type { DialogueDefinition } from "@glodvaka/domain";

export const ragnarDialogue = {
  entryNodeId: "greeting",
  nodes: {
    greeting: {
      text: "If you are heading beyond the farms, make sure your weapon is ready.",
      choices: [
        {
          text: "What threatens Goldvale?",
          nextNodeId: "conversation",
        },
      ],
    },
    conversation: {
      text: "Wolves trouble the roads, and outlaws prey on isolated travellers. Torsten can help you with equipment before you set out.",
      choices: [],
    },
  },
} satisfies DialogueDefinition;
