import type { DialogueDefinition } from "@glodvaka/domain";

export const aegirDialogue = {
  entryNodeId: "greeting",
  nodes: {
    greeting: {
      text: "A good brew cannot be hurried, no matter how thirsty the customer.",
      choices: [
        {
          text: "What goes into your brews?",
          nextNodeId: "conversation",
        },
      ],
    },
    conversation: {
      text: "Grain and water are a beginning. The character comes from the finer ingredients, which sometimes arrive from surprisingly distant places.",
      choices: [],
    },
  },
} satisfies DialogueDefinition;
