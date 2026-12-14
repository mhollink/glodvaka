import type { DialogueDefinition } from "@glodvaka/domain";

export const hildaDialogue = {
  entryNodeId: "greeting",
  nodes: {
    greeting: {
      text: "Sit a while if you wish. The wind has told me all its stories already.",
      choices: [
        {
          text: "What stories do you remember?",
          nextNodeId: "conversation",
        },
      ],
    },
    conversation: {
      text: "There are songs about a king who ruled from a throne of ice. Nobody agrees whether he was a man, a jotunn or merely a warning.",
      choices: [],
    },
  },
} satisfies DialogueDefinition;
