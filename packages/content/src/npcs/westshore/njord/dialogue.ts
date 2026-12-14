import type { DialogueDefinition } from "@glodvaka/domain";

export const njordDialogue = {
  entryNodeId: "greeting",
  nodes: {
    greeting: {
      text: "May the sea be kinder to you than it has been to others.",
      choices: [
        {
          text: "Why tend this shrine?",
          nextNodeId: "conversation",
        },
      ],
    },
    conversation: {
      text: "Families come here to remember the departed. The gods may or may not listen, but the living deserve a place to share their grief.",
      choices: [],
    },
  },
} satisfies DialogueDefinition;
