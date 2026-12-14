import type { DialogueDefinition } from "@glodvaka/domain";

export const heddaDialogue = {
  entryNodeId: "greeting",
  nodes: {
    greeting: {
      text: "Shining ore is no guarantee of a useful ingot.",
      choices: [
        {
          text: "Who buys your ore?",
          nextNodeId: "conversation",
        },
      ],
    },
    conversation: {
      text: "Gunnar in Sindergard is particular about his metals. I respect that, even if it makes bargaining with him a lengthy affair.",
      choices: [],
    },
  },
} satisfies DialogueDefinition;
