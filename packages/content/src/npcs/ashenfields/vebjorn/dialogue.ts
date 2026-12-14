import type { DialogueDefinition } from "@glodvaka/domain";

export const vebjornDialogue = {
  entryNodeId: "greeting",
  nodes: {
    greeting: {
      text: "A successful expedition is one from which everyone returns.",
      choices: [
        {
          text: "What lies beyond Redfen?",
          nextNodeId: "conversation",
        },
      ],
    },
    conversation: {
      text: "Harsh ground and old places whose stories are older than our settlements. Tyrvald has spent more time in the wastes than anyone I know.",
      choices: [],
    },
  },
} satisfies DialogueDefinition;
