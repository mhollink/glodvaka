import type { DialogueDefinition } from "@glodvaka/domain";

export const ingridDialogue = {
  entryNodeId: "greeting",
  nodes: {
    greeting: {
      text: "Take a seat if the road has worn you out.",
      choices: [
        {
          text: "Do you hear much news?",
          nextNodeId: "conversation",
        },
      ],
    },
    conversation: {
      text: "More than I can remember. Every sailor has a different account of the last storm, and none of them admits to being frightened.",
      choices: [],
    },
  },
} satisfies DialogueDefinition;
