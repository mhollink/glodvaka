import type { DialogueDefinition } from "@glodvaka/domain";

export const sivDialogue = {
  entryNodeId: "greeting",
  nodes: {
    greeting: {
      text: "People lose the strangest things at sea.",
      choices: [
        {
          text: "What have you found?",
          nextNodeId: "conversation",
        },
      ],
    },
    conversation: {
      text: "Broken fittings, bits of worked stone and the occasional object I cannot recognise. Runa is always interested in the unusual pieces.",
      choices: [],
    },
  },
} satisfies DialogueDefinition;
