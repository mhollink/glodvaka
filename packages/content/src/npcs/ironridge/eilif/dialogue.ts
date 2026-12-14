import type { DialogueDefinition } from "@glodvaka/domain";

export const eilifDialogue = {
  entryNodeId: "greeting",
  nodes: {
    greeting: {
      text: "Do not bother wiping the dust off until you are leaving.",
      choices: [
        {
          text: "Why is coal so important?",
          nextNodeId: "conversation",
        },
      ],
    },
    conversation: {
      text: "The smiths and their fires are hungry. Without a steady supply of coal, the furnaces of Ironridge would have little to say.",
      choices: [],
    },
  },
} satisfies DialogueDefinition;
