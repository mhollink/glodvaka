import type { DialogueDefinition } from "@glodvaka/domain";

export const leifDialogue = {
  entryNodeId: "greeting",
  nodes: {
    greeting: {
      text: "The fish have no interest in how impatient you are.",
      choices: [
        {
          text: "Have you always fished here?",
          nextNodeId: "conversation",
        },
      ],
    },
    conversation: {
      text: "I spent years fishing with Rolf on the Greywater Coast. These days I prefer a river that does not try to swallow my boat.",
      choices: [],
    },
  },
} satisfies DialogueDefinition;
