import type { DialogueDefinition } from "@glodvaka/domain";

export const bragiDialogue = {
  entryNodeId: "greeting",
  nodes: {
    greeting: {
      text: "Keep your footing and do not mistake confidence for experience.",
      choices: [
        {
          text: "What is the work like?",
          nextNodeId: "conversation",
        },
      ],
    },
    conversation: {
      text: "Steady, if you know what you are doing. Sten has taught half the miners here how to recognise a good seam.",
      choices: [],
    },
  },
} satisfies DialogueDefinition;
