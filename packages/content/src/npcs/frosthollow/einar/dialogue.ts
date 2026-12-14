import type { DialogueDefinition } from "@glodvaka/domain";

export const einarDialogue = {
  entryNodeId: "greeting",
  nodes: {
    greeting: {
      text: "Count your provisions before you leave, not after you need them.",
      choices: [
        {
          text: "What do travellers often forget?",
          nextNodeId: "conversation",
        },
      ],
    },
    conversation: {
      text: "Food, usually. They remember their finest weapon and forget that an empty stomach is no help in a fight.",
      choices: [],
    },
  },
} satisfies DialogueDefinition;
