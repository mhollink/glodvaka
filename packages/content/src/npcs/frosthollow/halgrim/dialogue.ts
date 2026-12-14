import type { DialogueDefinition } from "@glodvaka/domain";

export const halgrimDialogue = {
  entryNodeId: "greeting",
  nodes: {
    greeting: {
      text: "A forge is a welcome sight when the rest of the world is frozen.",
      choices: [
        {
          text: "What do you forge?",
          nextNodeId: "conversation",
        },
      ],
    },
    conversation: {
      text: "Whatever will survive the cold. Metal and timber both have their limits, and I have learned to respect them.",
      choices: [],
    },
  },
} satisfies DialogueDefinition;
