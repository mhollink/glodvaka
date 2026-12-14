import type { DialogueDefinition } from "@glodvaka/domain";

export const freydisDialogue = {
  entryNodeId: "greeting",
  nodes: {
    greeting: {
      text: "The north is unforgiving, but it need not be your enemy.",
      choices: [
        {
          text: "What should I know about Frosthollow?",
          nextNodeId: "conversation",
        },
      ],
    },
    conversation: {
      text: "Prepare carefully. Even experienced expeditions can vanish here. Tyrvald once travelled with mine, before he chose the southern wastes.",
      choices: [],
    },
  },
} satisfies DialogueDefinition;
