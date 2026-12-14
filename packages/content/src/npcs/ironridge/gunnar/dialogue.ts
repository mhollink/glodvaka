import type { DialogueDefinition } from "@glodvaka/domain";

export const gunnarDialogue = {
  entryNodeId: "greeting",
  nodes: {
    greeting: {
      text: "A weapon should be judged by its work, not its polish.",
      choices: [
        {
          text: "Do you know Torsten?",
          nextNodeId: "conversation",
        },
      ],
    },
    conversation: {
      text: "We learned from the same master. Torsten makes respectable tools, although I would never let him hear me say that.",
      choices: [],
    },
  },
} satisfies DialogueDefinition;
