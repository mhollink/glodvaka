import type { DialogueDefinition } from "@glodvaka/domain";

export const ulfDialogue = {
  entryNodeId: "greeting",
  nodes: {
    greeting: {
      text: "Stone does not forgive a careless hand.",
      choices: [
        {
          text: "What do you do with the stone?",
          nextNodeId: "conversation",
        },
      ],
    },
    conversation: {
      text: "Some is used for hearths and foundations. Other pieces go to the smiths; they always find a use for sturdy materials.",
      choices: [],
    },
  },
} satisfies DialogueDefinition;
