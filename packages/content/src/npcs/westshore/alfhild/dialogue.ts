import type { DialogueDefinition } from "@glodvaka/domain";

export const alfhildDialogue = {
  entryNodeId: "greeting",
  nodes: {
    greeting: {
      text: "A market is only useful if people can afford what they need.",
      choices: [
        {
          text: "What do people look for?",
          nextNodeId: "conversation",
        },
      ],
    },
    conversation: {
      text: "Tools, food and reliable equipment. The rarest goods draw attention, but the ordinary ones keep a market alive.",
      choices: [],
    },
  },
} satisfies DialogueDefinition;
