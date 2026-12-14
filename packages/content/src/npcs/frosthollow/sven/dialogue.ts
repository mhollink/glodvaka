import type { DialogueDefinition } from "@glodvaka/domain";

export const svenDialogue = {
  entryNodeId: "greeting",
  nodes: {
    greeting: {
      text: "Keep your eyes on the snow. It tells you who passed before you.",
      choices: [
        {
          text: "What lives in these woods?",
          nextNodeId: "conversation",
        },
      ],
    },
    conversation: {
      text: "Frost wolves and snow bears, among other creatures. Bera appreciates good hides, but no pelt is worth a foolish encounter.",
      choices: [],
    },
  },
} satisfies DialogueDefinition;
