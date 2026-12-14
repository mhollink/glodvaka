import type { DialogueDefinition } from "@glodvaka/domain";

export const roaldDialogue = {
  entryNodeId: "greeting",
  nodes: {
    greeting: {
      text: "The secret is the smoke, not the size of the flame.",
      choices: [
        {
          text: "Do you trade with the north?",
          nextNodeId: "conversation",
        },
      ],
    },
    conversation: {
      text: "Gudrun in Skeldvik and I sometimes exchange advice. The northern fish are different, but a patient fire is useful anywhere.",
      choices: [],
    },
  },
} satisfies DialogueDefinition;
