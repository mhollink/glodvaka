import type { DialogueDefinition } from "@glodvaka/domain";

export const hildurDialogue = {
  entryNodeId: "greeting",
  nodes: {
    greeting: {
      text: "The forest gives us much, but it does not give us everything.",
      choices: [
        {
          text: "What do you trade?",
          nextNodeId: "conversation",
        },
      ],
    },
    conversation: {
      text: "Useful goods from outside Eldermoor, and the work of local craftsmen. I prefer dealing with people who do not treat the woods as an endless storehouse.",
      choices: [],
    },
  },
} satisfies DialogueDefinition;
