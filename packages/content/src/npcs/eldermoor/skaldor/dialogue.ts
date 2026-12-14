import type { DialogueDefinition } from "@glodvaka/domain";

export const skaldorDialogue = {
  entryNodeId: "greeting",
  nodes: {
    greeting: {
      text: "I know three endings to the same tale, and all of them are true according to somebody.",
      choices: [
        {
          text: "What stories are told here?",
          nextNodeId: "conversation",
        },
      ],
    },
    conversation: {
      text: "There are tales of a time when people shaped more than wood and stone. The scholars prefer written proof, but I think the songs deserve attention too.",
      choices: [],
    },
  },
} satisfies DialogueDefinition;
