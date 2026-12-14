import type { DialogueDefinition } from "@glodvaka/domain";

export const bodilDialogue = {
  entryNodeId: "greeting",
  nodes: {
    greeting: {
      text: "A steady mill and a good harvest keep a village alive.",
      choices: [
        {
          text: "Where should I begin?",
          nextNodeId: "conversation",
        },
      ],
    },
    conversation: {
      text: "The wheat at Sunfield Farm is a fine start. Bring it to the mill before trying to bake anything at Eldenvik's hearth.",
      choices: [],
    },
  },
} satisfies DialogueDefinition;
