import type { DialogueDefinition } from "@glodvaka/domain";

export const hrafnaDialogue = {
  entryNodeId: "greeting",
  nodes: {
    greeting: {
      text: "Keep your attention on the path. The grove has a way of drawing it elsewhere.",
      choices: [
        {
          text: "Is this place dangerous?",
          nextNodeId: "conversation",
        },
      ],
    },
    conversation: {
      text: "It can be. I watch for changes and warn Liv when something seems out of place. Curiosity is no substitute for caution.",
      choices: [],
    },
  },
} satisfies DialogueDefinition;
