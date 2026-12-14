import type { DialogueDefinition } from "@glodvaka/domain";

export const gerdDialogue = {
  entryNodeId: "greeting",
  nodes: {
    greeting: {
      text: "A broken relic can be more interesting than an intact trinket.",
      choices: [
        {
          text: "What have you discovered?",
          nextNodeId: "conversation",
        },
      ],
    },
    conversation: {
      text: "Some objects show signs of tremendous heat, yet their markings remain clear. Rannveig thinks they might help explain the region's past.",
      choices: [],
    },
  },
} satisfies DialogueDefinition;
