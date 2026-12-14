import type { DialogueDefinition } from "@glodvaka/domain";

export const hrodmarDialogue = {
  entryNodeId: "greeting",
  nodes: {
    greeting: {
      text: "Ivar says the fire does not care how many times I have practised.",
      choices: [
        {
          text: "How is your apprenticeship going?",
          nextNodeId: "conversation",
        },
      ],
    },
    conversation: {
      text: "Slowly, which he insists is the proper speed. I would rather make one sound piece than a pile of impressive mistakes.",
      choices: [],
    },
  },
} satisfies DialogueDefinition;
