import type { DialogueDefinition } from "@glodvaka/domain";

export const eldrinDialogue = {
  entryNodeId: "greeting",
  nodes: {
    greeting: {
      text: "There are parts of this place I know well and parts I barely understand.",
      choices: [
        {
          text: "Does the runeforge still work?",
          nextNodeId: "conversation",
        },
      ],
    },
    conversation: {
      text: "I keep it in good order, but I would not claim to know everything its builders intended. Care is more useful than reckless curiosity.",
      choices: [],
    },
  },
} satisfies DialogueDefinition;
