import type { DialogueDefinition } from "@glodvaka/domain";

export const svanhildDialogue = {
  entryNodeId: "greeting",
  nodes: {
    greeting: {
      text: "We did not settle here because the land was kind to us.",
      choices: [
        {
          text: "Why did people settle here?",
          nextNodeId: "conversation",
        },
      ],
    },
    conversation: {
      text: "Some came for the minerals, some for shelter from troubles elsewhere. In time they built a home in a place others thought impossible to inhabit.",
      choices: [],
    },
  },
} satisfies DialogueDefinition;
