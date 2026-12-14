import type { DialogueDefinition } from "@glodvaka/domain";

export const knutDialogue = {
  entryNodeId: "greeting",
  nodes: {
    greeting: {
      text: "The raiders are bold, but boldness is not the same as courage.",
      choices: [
        {
          text: "Have you served elsewhere?",
          nextNodeId: "conversation",
        },
      ],
    },
    conversation: {
      text: "Ragnar and I once shared a watch in Goldvale. He took the inland roads, while I came here to keep an eye on the coast.",
      choices: [],
    },
  },
} satisfies DialogueDefinition;
