import type { DialogueDefinition } from "@glodvaka/domain";

export const hakonDialogue = {
  entryNodeId: "greeting",
  nodes: {
    greeting: {
      text: "Ironridge sends its metal further than most of its people travel.",
      choices: [
        {
          text: "Where does it end up?",
          nextNodeId: "conversation",
        },
      ],
    },
    conversation: {
      text: "Goldvale takes plenty, and Brandheim is always interested in unusual materials. What they make of them is their business.",
      choices: [],
    },
  },
} satisfies DialogueDefinition;
