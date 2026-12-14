import type { DialogueDefinition } from "@glodvaka/domain";

export const thyraDialogue = {
  entryNodeId: "greeting",
  nodes: {
    greeting: {
      text: "Dry sacks, clear shelves, and no mice. That is all I ask.",
      choices: [
        {
          text: "Do you get many travellers?",
          nextNodeId: "conversation",
        },
      ],
    },
    conversation: {
      text: "More than we used to. Those heading for the northern roads often stop here to sort out their provisions.",
      choices: [],
    },
  },
} satisfies DialogueDefinition;
