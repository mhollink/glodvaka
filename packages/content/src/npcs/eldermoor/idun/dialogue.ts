import type { DialogueDefinition } from "@glodvaka/domain";

export const idunDialogue = {
  entryNodeId: "greeting",
  nodes: {
    greeting: {
      text: "Not everything worth remembering was written down.",
      choices: [
        {
          text: "What are the old ways?",
          nextNodeId: "conversation",
        },
      ],
    },
    conversation: {
      text: "Offerings, stories and promises passed from one generation to the next. Some customs outlived their meaning; others may still matter more than we know.",
      choices: [],
    },
  },
} satisfies DialogueDefinition;
