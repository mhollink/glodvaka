import type { DialogueDefinition } from "@glodvaka/domain";

export const ragnaDialogue = {
  entryNodeId: "greeting",
  nodes: {
    greeting: {
      text: "An impressive piece of armour is useless if it fails at the wrong moment.",
      choices: [
        {
          text: "What makes good armour?",
          nextNodeId: "conversation",
        },
      ],
    },
    conversation: {
      text: "Strong metal and careful workmanship. Protection is worth considering alongside your weapon, especially when the creatures get larger.",
      choices: [],
    },
  },
} satisfies DialogueDefinition;
