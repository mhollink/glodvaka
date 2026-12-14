import type { DialogueDefinition } from "@glodvaka/domain";

export const stenDialogue = {
  entryNodeId: "greeting",
  nodes: {
    greeting: {
      text: "There is more to mining than swinging a pickaxe.",
      choices: [
        {
          text: "What makes a good miner?",
          nextNodeId: "conversation",
        },
      ],
    },
    conversation: {
      text: "Knowing which rock is worth the effort. Arne in Frosthollow and I have argued about ore seams for longer than I care to admit.",
      choices: [],
    },
  },
} satisfies DialogueDefinition;
