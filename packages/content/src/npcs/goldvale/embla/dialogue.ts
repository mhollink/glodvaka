import type { DialogueDefinition } from "@glodvaka/domain";

export const emblaDialogue = {
  entryNodeId: "greeting",
  nodes: {
    greeting: {
      text: "The best berries are rarely the ones closest to the path.",
      choices: [
        {
          text: "What grows here?",
          nextNodeId: "conversation",
        },
      ],
    },
    conversation: {
      text: "Elderberries and bilberries. I learned to recognise them before I could read, and still find something new each season.",
      choices: [],
    },
  },
} satisfies DialogueDefinition;
