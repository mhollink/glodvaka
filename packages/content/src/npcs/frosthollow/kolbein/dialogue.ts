import type { DialogueDefinition } from "@glodvaka/domain";

export const kolbeinDialogue = {
  entryNodeId: "greeting",
  nodes: {
    greeting: {
      text: "In this country, a good supply of food is a kind of wealth.",
      choices: [
        {
          text: "Who buys your provisions?",
          nextNodeId: "conversation",
        },
      ],
    },
    conversation: {
      text: "Mostly miners and travellers heading inland. Einar at Stormvale is always concerned about keeping his stores full.",
      choices: [],
    },
  },
} satisfies DialogueDefinition;
