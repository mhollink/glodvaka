import type { DialogueDefinition } from "@glodvaka/domain";

export const eydisDialogue = {
  entryNodeId: "greeting",
  nodes: {
    greeting: {
      text: "Even good timber can be ruined by careless storage.",
      choices: [
        {
          text: "Why sort the wood?",
          nextNodeId: "conversation",
        },
      ],
    },
    conversation: {
      text: "Different pieces suit different tasks. Arvid would rather spend an extra hour choosing the right material than waste a day working the wrong one.",
      choices: [],
    },
  },
} satisfies DialogueDefinition;
