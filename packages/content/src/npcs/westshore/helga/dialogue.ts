import type { DialogueDefinition } from "@glodvaka/domain";

export const helgaDialogue = {
  entryNodeId: "greeting",
  nodes: {
    greeting: {
      text: "If you want a good story, listen to the quiet sailor in the corner.",
      choices: [
        {
          text: "What is the latest gossip?",
          nextNodeId: "conversation",
        },
      ],
    },
    conversation: {
      text: "Someone claims to have seen lights near the Drowned Barrow. I would rather hear the story than go looking for proof myself.",
      choices: [],
    },
  },
} satisfies DialogueDefinition;
