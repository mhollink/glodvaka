import type { DialogueDefinition } from "@glodvaka/domain";

export const bergitDialogue = {
  entryNodeId: "greeting",
  nodes: {
    greeting: {
      text: "A fine catch is only fine until it sits too long in the sun.",
      choices: [
        {
          text: "Where do you get your fish?",
          nextNodeId: "conversation",
        },
      ],
    },
    conversation: {
      text: "From the coastal waters and the rivers inland. Roald preserves the fish that are destined for longer journeys.",
      choices: [],
    },
  },
} satisfies DialogueDefinition;
