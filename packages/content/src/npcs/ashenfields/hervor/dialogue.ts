import type { DialogueDefinition } from "@glodvaka/domain";

export const hervorDialogue = {
  entryNodeId: "greeting",
  nodes: {
    greeting: {
      text: "The land looks barren until you learn where to look.",
      choices: [
        {
          text: "What survives out here?",
          nextNodeId: "conversation",
        },
      ],
    },
    conversation: {
      text: "Hardy plants and curious fungi. Sunniva studies some of the stranger growths, though I am content to recognise what is useful.",
      choices: [],
    },
  },
} satisfies DialogueDefinition;
