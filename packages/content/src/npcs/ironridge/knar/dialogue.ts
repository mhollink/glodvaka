import type { DialogueDefinition } from "@glodvaka/domain";

export const knarDialogue = {
  entryNodeId: "greeting",
  nodes: {
    greeting: {
      text: "A missing tool is troublesome. A missing miner is worse.",
      choices: [
        {
          text: "How do you help the miners?",
          nextNodeId: "conversation",
        },
      ],
    },
    conversation: {
      text: "I keep track of their supplies and make sure somebody knows where they are heading. The old workings have swallowed enough people already.",
      choices: [],
    },
  },
} satisfies DialogueDefinition;
