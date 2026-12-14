import type { DialogueDefinition } from "@glodvaka/domain";

export const signeDialogue = {
  entryNodeId: "greeting",
  nodes: {
    greeting: {
      text: "A fine tool is worth little if it is wrong for the job.",
      choices: [
        {
          text: "What do people look for here?",
          nextNodeId: "conversation",
        },
      ],
    },
    conversation: {
      text: "Reliable equipment for difficult materials. Brandr enjoys inventing new things, but most workers simply want their tools to last.",
      choices: [],
    },
  },
} satisfies DialogueDefinition;
