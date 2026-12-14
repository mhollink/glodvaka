import type { DialogueDefinition } from "@glodvaka/domain";

export const tovaDialogue = {
  entryNodeId: "greeting",
  nodes: {
    greeting: {
      text: "Your belongings are safer here than on the road.",
      choices: [
        {
          text: "How does the bank work?",
          nextNodeId: "conversation",
        },
      ],
    },
    conversation: {
      text: "You can leave your spare goods at any bank and collect them at another. There is little sense carrying everything you own into the woods.",
      choices: [],
    },
  },
} satisfies DialogueDefinition;
