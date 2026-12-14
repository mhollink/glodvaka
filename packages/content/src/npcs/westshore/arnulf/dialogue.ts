import type { DialogueDefinition } from "@glodvaka/domain";

export const arnulfDialogue = {
  entryNodeId: "greeting",
  nodes: {
    greeting: {
      text: "Everything has a price, though not everything is worth paying for.",
      choices: [
        {
          text: "Do you know any inland traders?",
          nextNodeId: "conversation",
        },
      ],
    },
    conversation: {
      text: "Haldor has a good eye for useful gear. He knows what travellers actually need, rather than what merchants wish they would buy.",
      choices: [],
    },
  },
} satisfies DialogueDefinition;
