import type { DialogueDefinition } from "@glodvaka/domain";

export const viggoDialogue = {
  entryNodeId: "greeting",
  nodes: {
    greeting: {
      text: "A coin saved is a coin you need not earn again.",
      choices: [
        {
          text: "What brings people to Ravnvik?",
          nextNodeId: "conversation",
        },
      ],
    },
    conversation: {
      text: "The market, mostly. Traders can leave their surplus at the bank instead of carrying it all along the coast.",
      choices: [],
    },
  },
} satisfies DialogueDefinition;
