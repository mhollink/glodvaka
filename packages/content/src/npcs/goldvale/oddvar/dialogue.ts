import type { DialogueDefinition } from "@glodvaka/domain";

export const oddvarDialogue = {
  entryNodeId: "greeting",
  nodes: {
    greeting: {
      text: "A good ingot tells you more than a merchant's promises.",
      choices: [
        {
          text: "Where do the metals come from?",
          nextNodeId: "conversation",
        },
      ],
    },
    conversation: {
      text: "Copper and other common ores keep the local forge busy. The merchants from Ironridge bring tales of much richer seams.",
      choices: [],
    },
  },
} satisfies DialogueDefinition;
