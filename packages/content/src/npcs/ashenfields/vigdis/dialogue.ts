import type { DialogueDefinition } from "@glodvaka/domain";

export const vigdisDialogue = {
  entryNodeId: "greeting",
  nodes: {
    greeting: {
      text: "Ash is not always an ending. Sometimes it is what remains to be remembered.",
      choices: [
        {
          text: "What do your traditions teach?",
          nextNodeId: "conversation",
        },
      ],
    },
    conversation: {
      text: "That destruction and renewal belong to the same world. Our stories speak of a great burning, but people disagree on what it meant.",
      choices: [],
    },
  },
} satisfies DialogueDefinition;
