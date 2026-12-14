import type { DialogueDefinition } from "@glodvaka/domain";

export const yrsaDialogue = {
  entryNodeId: "greeting",
  nodes: {
    greeting: {
      text: "A pretty plant is not necessarily a harmless one.",
      choices: [
        {
          text: "How do I learn about herbs?",
          nextNodeId: "conversation",
        },
      ],
    },
    conversation: {
      text: "Start by recognising what grows around you. Linn in Mossveil Woods is particularly good at spotting things other gatherers overlook.",
      choices: [],
    },
  },
} satisfies DialogueDefinition;
