import type { DialogueDefinition } from "@glodvaka/domain";

export const halvardDialogue = {
  entryNodeId: "greeting",
  nodes: {
    greeting: {
      text: "A wagon of planks can be worth more than a forest of uncut trees.",
      choices: [
        {
          text: "Where does the timber go?",
          nextNodeId: "conversation",
        },
      ],
    },
    conversation: {
      text: "Oakridge always needs good wood for its workshop. The rest depends on what the other settlements are building.",
      choices: [],
    },
  },
} satisfies DialogueDefinition;
