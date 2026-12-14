import type { DialogueDefinition } from "@glodvaka/domain";

export const eddaDialogue = {
  entryNodeId: "greeting",
  nodes: {
    greeting: {
      text: "A sharp hatchet makes the whole day easier.",
      choices: [
        {
          text: "Where does your timber go?",
          nextNodeId: "conversation",
        },
      ],
    },
    conversation: {
      text: "Much of it ends up in Oakridge. Eirik always has another tool to put together, and Brynja makes use of the smaller pieces.",
      choices: [],
    },
  },
} satisfies DialogueDefinition;
