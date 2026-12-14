import type { DialogueDefinition } from "@glodvaka/domain";

export const beraDialogue = {
  entryNodeId: "greeting",
  nodes: {
    greeting: {
      text: "A fine hide is worth little if you ruin it through haste.",
      choices: [
        {
          text: "What makes a useful hide?",
          nextNodeId: "conversation",
        },
      ],
    },
    conversation: {
      text: "Condition matters as much as the animal it came from. Sven brings me stories of the northern beasts, and sometimes hides worth the trouble.",
      choices: [],
    },
  },
} satisfies DialogueDefinition;
